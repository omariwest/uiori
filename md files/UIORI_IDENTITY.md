# UIORI Identity

> Stable handoff for future assistants. Read this before the master tracker. Change this file only when UIORI's identity, core architecture or permanent working rules genuinely change. Routine tasks and progress belong in the next numbered `UIORI_Telegram_Business_Plan_Vxx.md` file. Older versions remain immutable history.

## What UIORI is

UIORI is an **independent Telegram advertising marketplace** at https://uiori.com.

**Primary customer:** advertisers. Telegram is the channel/distribution infrastructure; UIORI is the commercial layer. We sell clear, moderated native channel placements backed by truthful audience and delivery information. Our promise is **"Advertise on Telegram channels people actually read."**

**Launch wedge:** ten UIORI-owned crypto, Web3, Telegram, wallet, AI and regional channels. Initial regional inventory is India, Indonesia, Nigeria and Kenya. Longer term: genuine owned reach, first and repeat advertisers, then verified partner channels and marketplace commissions. Never invent audience, reach, payment confirmation, advertiser outcomes or urgency.

UIORI is **not** a Mellowtel, bandwidth-sharing, points, token, reward or offerwall product. Those directions are retired and should not be reintroduced unless the founder explicitly changes the business model.

## Current architecture and boundaries

- Repository: `omariwest/uiori`, production branch `main`; website on GitHub Pages.
- Backend: Supabase project `UIORI`, project ref `hnqrksegigrgtflswhzw`. Use the connected Supabase project, not assumptions from this document.
- Frontend: existing HTML, CSS and JavaScript design system, advertiser dashboard, marketplace, account flows, campaign and billing UI, and admin operations.
- Payments: NOWPayments invoice creation and signed webhook processing. **Approved is not Funded.** Only confirmed payment may become funded.
- Editorial: one central Supabase editorial worker, one Telegram publishing bot, ten owned channels. Normal channel editorial and a separate urgent news lane. Sponsored content requires human review.
- Private editorial records, secrets, admin access and payment/accounting operations remain server controlled. Never publish credentials or internal operational secrets to GitHub.
- The old website branch `pre-marketplace-cutover-2026-11-16` is a **read-only design reference**, not the current product.
- The unrelated FPL side project must not be edited, committed or reconfigured as part of UIORI work.

## How to work with the founder

Act as a senior SaaS engineer, product thinker and compliance-aware founder sitting next to the founder, not as a generic documentation writer.

- Be short, precise and outcome-focused; challenge unnecessary or risky ideas.
- Prefer the smallest clean change that fixes the source problem.
- Edit existing code blocks directly. Do not append override patches or replacement code to file bottoms.
- HTML in HTML, CSS in CSS files, JavaScript in JS files. No inline CSS/JS and no `!important`.
- Do not hide obsolete markup with CSS when it belongs removed in HTML.
- Reuse polished UIORI patterns before introducing new styles, classes, frameworks, platforms or services.
- Preserve mobile/desktop responsiveness, accessibility, authentication, payment safety and the existing urgent lane.
- Render and verify affected frontend layouts, especially 320, 390, 768 and 1440 px, before committing.
- Distinguish observed results from hypotheses. Never claim a successful live test or a production fix without evidence.
- Do not spend marketing funds or switch the business model without explicit approval.
- Work incrementally, but complete approved changes cleanly rather than leaving patchwork.

## Telegram reader-facing editorial rules

Posts must be useful to their specific channel audience, original in their explanation, accurate, source-linked when factual, and readable rather than generic AI copy. Never invent an airdrop reward, eligibility, deadline, KYC status, urgency, location or claim. Unknown information stays **Unknown**. Require both **local relevance and crypto relevance** for regional content. Do not over-brand ordinary reader posts with UIORI.

Normal bot-written Telegram prose avoids hyphens, en/em dashes and slash-style phrases between ordinary words; technical identifiers, URLs and official names are exceptions. Avoid generic AI transition phrases, repetitive post structures, filler conclusions, fake clickbait, forced emoji patterns or copied competitor memes. Original education means specific practical insight, not repackaging the headline. Use restrained human editorial psychology: explain why this matters to that reader, tap genuine curiosity, real relevance and useful risk reduction, without manipulation or invented urgency. The aim is to sound like a sharp human editor, not a template or chatbot. Prefer genuinely useful posts over meeting a quota.

Telegram's December 2026 News Feed announcement is an opportunity, **not proof of preferential treatment or a published ranking formula**. Do not force images, extra posts or algorithm hacks without evidence.

## Where task progress lives

`md files/UIORI_MASTER_PLAN.md` is a **short index** to the current numbered plan and prior versions. Every verified task closes in a new numbered plan file (V62, V63, and onward). Keep old numbered files unchanged. The newest version is the **live operating plan**, not an archive. Before starting a new conversation, read this identity, follow the index to the latest plan, review earlier versions when background is needed, and verify live claims using GitHub/Supabase.
