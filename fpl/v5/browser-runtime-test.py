"""Offline end-to-end dashboard smoke test. Requires local Node and Playwright/Chromium.
Uses only the synthetic local fixture server; no live feeds, account access or deployment.
Run: python fpl/v5/browser-runtime-test.py
Optional CHROMIUM_PATH points to an installed Chromium executable.
"""
import json
import os
import pathlib
import subprocess
import tempfile
import urllib.request
from playwright.sync_api import sync_playwright, expect

ROOT = pathlib.Path(__file__).resolve().parent
server = subprocess.Popen(["node", str(ROOT / "runtime-smoke.mjs"), "--serve-fixture"],
                          stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
tests = []
try:
    url = server.stdout.readline().strip()
    if not url.startswith("http://127.0.0.1:"):
        raise RuntimeError("Synthetic fixture server did not start")
    with urllib.request.urlopen(url + "/fpl/v5/current-data", timeout=20) as r:
        payload = json.load(r)
    assert payload["coverage"]["valid"] == 500 and payload["decisionAuthorized"] is False
    # Fixed historical fixture is never labeled live inside the browser account test.
    raw = {**payload["bundle"], "mode": "ARCHIVE"}
    with tempfile.TemporaryDirectory(prefix="or1-browser-") as tmp, sync_playwright() as pw:
        opts = {"headless": True}
        if os.environ.get("CHROMIUM_PATH"):
            opts["executable_path"] = os.environ["CHROMIUM_PATH"]
        browser = pw.chromium.launch(**opts)
        try:
            page = browser.new_page(accept_downloads=True)
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.goto(url + "/fpl/v5/", wait_until="load", timeout=30000)
            expect(page.locator("h1")).to_contain_text("Decision laboratory")
            expect(page.locator("#transfer")).to_be_disabled()
            tests.append("actual dashboard loads, no account initially")
            page.locator("#bundle").set_input_files({"name": "synthetic-archive.json",
                "mimeType": "application/json", "buffer": json.dumps(raw).encode()})
            expect(page.locator("#dataStatus")).to_contain_text("Archived research market validated", timeout=30000)
            expect(page.locator("#rowCount")).to_contain_text("500 of 500")
            expect(page.locator(".owned-id")).to_have_count(15)
            tests.append("real worker ingests synthetic archived market")
            ids = [1, 2, 21, 22, 23, 24, 25, 46, 47, 48, 49, 50, 61, 62, 63]
            for i, pid in enumerate(ids):
                page.locator(".owned-id").nth(i).select_option(str(pid))
            for i in range(15):
                page.locator(".sale").nth(i).fill("5")
            page.locator("#bank").fill("0")
            page.locator("#ft").select_option("2")
            expect(page.locator("#accountStatus")).to_contain_text("Legal research account")
            tests.append("legal account entered without credentials")
            page.locator("#maxFT").select_option("1")
            page.locator("#transfer").click()
            expect(page.locator("#runStatus")).to_contain_text("search complete", timeout=120000)
            expect(page.locator("#export")).to_be_enabled()
            tests.append("actual raw transfer worker calculation")
            with page.expect_download() as event:
                page.locator("#export").click()
            download = event.value
            target = pathlib.Path(tmp) / "research.json"
            download.save_as(target)
            out = json.loads(target.read_text())
            assert out["decisionAuthorized"] is False and out["market"]["mode"] == "ARCHIVE"
            assert out["result"]["searchComplete"] and out["account"]["bankTenths"] == 0
            tests.append("private research export has real result and no authority")
            page.locator("#qualified").click()
            expect(page.locator("#runStatus")).to_contain_text("NO_EVIDENCE_SUPPLIED", timeout=120000)
            tests.append("missing gate evidence stays unresolved")
            page.locator("#lineup").click()
            expect(page.locator("#runStatus")).to_contain_text("All legal XIs", timeout=120000)
            tests.append("actual lineup sensitivity worker")
            page.locator("#strategy").click()
            expect(page.locator("#runStatus")).to_contain_text("Catalog-limited comparison", timeout=120000)
            tests.append("actual strategy worker")
            page.locator("#availabilitySensitivity").check()
            page.locator("#strategy").click()
            expect(page.locator("#runStatus")).to_contain_text("Catalog-limited comparison", timeout=120000)
            expect(page.locator("#output")).to_contain_text("Uncalibrated")
            tests.append("availability strategy remains research-only")
            page.locator("#integrated").click()
            expect(page.locator("#runStatus")).to_contain_text("RESEARCH_CALCULATIONS_COMPLETE", timeout=180000)
            expect(page.locator("#runStatus")).to_contain_text("UNRESOLVED")
            expect(page.locator("#output")).to_contain_text("OR1-v5-RC1-research")
            tests.append("integrated report calculates all four stages without authorizing acquisition")
            # Test that a failed current feed clears the previous archive rather than reusing it.
            page.route("**/fpl/v5/current-data", lambda route: route.fulfill(status=502,
                content_type="application/json", body=json.dumps({"error": "synthetic live failure",
                "decisionAuthorized": False})))
            page.locator("#current").click()
            expect(page.locator("#dataStatus")).to_contain_text("No archive fallback", timeout=30000)
            expect(page.locator("#transfer")).to_be_disabled()
            expect(page.locator("#export")).to_be_disabled()
            tests.append("current error never retains archived result")
            assert not errors, errors
            print(json.dumps({"passed": len(tests), "tests": tests,
                              "browser": browser.version, "decisionAuthorized": False}, indent=2))
        finally:
            browser.close()
finally:
    server.terminate()
    try:
        server.wait(timeout=5)
    except subprocess.TimeoutExpired:
        server.kill()
        server.wait()
