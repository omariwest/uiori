"""Optional local Chromium UI regression. No production deployment or account access.
Requires a local repo checkout, Python Playwright and Chromium. With --archive-dir,
serve the five exact pinned source files through browser request interception.
Without it, public raw GitHub network access is needed. Current API failure is
intentionally injected; this does not validate actual live transport.
"""
import argparse
import json
import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[2]
FILES = {"fpl-bootstrap_2026.json", "fpl-fixtures_2026.json", "fetch-manifest.json", "predictions.csv", "team.json"}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--archive-dir", type=Path)
    args = ap.parse_args()
    if args.archive_dir and not all((args.archive_dir / x).is_file() for x in FILES):
        raise SystemExit("All five pinned archive files are required")
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(ROOT)))
    Thread(target=server.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{server.server_port}/fpl/v5/"
    try:
        with sync_playwright() as pw:
            kwargs = {"headless": True}
            if os.environ.get("CHROMIUM_PATH"):
                kwargs["executable_path"] = os.environ["CHROMIUM_PATH"]
            browser = pw.chromium.launch(**kwargs)
            page = browser.new_page(viewport={"width": 1280, "height": 900}, accept_downloads=True)
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            if args.archive_dir:
                def archive(route):
                    name = route.request.url.split("/")[-1]
                    if name not in FILES:
                        route.abort()
                        return
                    route.fulfill(status=200, content_type="text/csv" if name.endswith(".csv") else "application/json", headers={"access-control-allow-origin": "*"}, body=(args.archive_dir / name).read_bytes())
                page.route("https://raw.githubusercontent.com/**", archive)
            page.route("https://fantasy.premierleague.com/**", lambda route: route.abort())
            page.goto(base)
            expect(page.locator("#transfer")).to_be_disabled()
            expect(page.locator("#strategy")).to_be_disabled()
            expect(page.locator("#evidenceStatus")).to_contain_text("10 research accounts", timeout=15000)
            page.locator("#archive").click()
            expect(page.locator("#dataStatus")).to_contain_text("Archived research market validated", timeout=40000)
            expect(page.locator("#marketRows tr")).to_have_count(686)
            expect(page.locator(".owned-id")).to_have_count(15)
            expect(page.locator("#accountMode")).to_contain_text("Not your account")
            page.locator("#query").fill("426")
            expect(page.locator("#marketRows tr")).to_have_count(1)
            page.locator("#query").fill("")
            expect(page.locator("#marketRows tr")).to_have_count(686)
            page.locator("#transfer").click()
            expect(page.locator("#runStatus")).to_contain_text("search complete", timeout=20000)
            expect(page.locator("#output")).to_contain_text("283.35")
            expect(page.locator("#output")).to_contain_text("Execution blocked")
            with page.expect_download() as dl:
                page.locator("#export").click()
            result = json.loads(Path(dl.value.path()).read_text())
            assert result["decisionAuthorized"] is False and result["result"]["nodes"] == 2518
            page.locator("#solverCatalog").check()
            page.locator("#strategy").click()
            expect(page.locator("#runStatus")).to_contain_text("9/9", timeout=40000)
            expect(page.locator("#output")).to_contain_text("294.95")
            expect(page.locator("#output")).to_contain_text("27 retained squads")
            page.locator("#bank").fill("0.1")
            expect(page.locator("#export")).to_be_disabled()
            expect(page.locator("#solverCatalog")).to_be_disabled()
            page.locator(".sale").first.fill("")
            expect(page.locator("#transfer")).to_be_disabled()
            page.locator("#archive").click()
            expect(page.locator("#dataStatus")).to_contain_text("Archived research market validated", timeout=40000)
            page.locator("#maxFT").select_option("2")
            page.locator("#transfer").click()
            page.locator("#cancel").click()
            expect(page.locator("#runStatus")).to_contain_text("Cancelled")
            expect(page.locator("#export")).to_be_disabled()
            page.locator("#current").click()
            expect(page.locator("#dataStatus")).to_contain_text("No archive fallback", timeout=40000)
            expect(page.locator("#marketView")).to_be_hidden()
            expect(page.locator("#transfer")).to_be_disabled()
            page.set_viewport_size({"width": 390, "height": 844})
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            assert not errors, errors
            browser.close()
            print("PASS: actual Chromium archive, worker, solver catalog, edits, cancellation, fail-closed current mode and mobile checks")
    finally:
        server.shutdown()


if __name__ == "__main__":
    main()
