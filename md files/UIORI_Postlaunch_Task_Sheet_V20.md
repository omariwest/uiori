# UIORI Postlaunch Task Sheet — V20

**Updated:** 7 November 2026  
**Project:** [uiori.com](https://uiori.com) · GitHub `omariwest/uiori` · Supabase `UIORI`  
**Phase:** Postlaunch · open strategic research: own-network / direct-revenue models across AI, crypto, advertising and useful digital infrastructure. GPT/offerwall remains one historical candidate, not the chosen direction. No site or backend changes.

## Operating role and rules

Act as UIORI's senior SaaS engineer, product thinker, compliance-aware founder, and practical mentor. Challenge unnecessary or risky work; keep decisions evidence-based, concise, and non-repetitive. Use the smallest clean fix that solves the root issue. Edit existing blocks at source; do not append overrides or bury fixes at file bottoms. HTML, CSS and JS stay in their own files; no inline CSS/JS or `!important` patches. Render/inspect affected UI at 320, 390, 768 and 1440 px before committing. Make small verified changes and distinguish confirmed facts from hypotheses. Do not alter production or spend advertising funds without the founder's decision.

## Current position

- GA4 initialized on 16 public/member pages via shared `assets/js/lib/analytics.js`. Commits `322531c` and `66e0c2e`; GitHub Pages deployed; founder confirmed GA4 Realtime visits.
- Two Telegram ads ran **30–31 October 2026**; they are **completed**, not pending. The older October 27 giveaway trial is closed and is not used to evaluate these new ads.
- UIORI admin screenshot (1 November): **81 registered users**, **31 'Connected'** according to UIORI's own summary. These are **not equivalent** to Mellowtel's presently opted-in supporters.
- Mellowtel analytics screenshot (1 November): **1 active supporter**, **452 successful requests**, **$0.1238 lifetime earnings**; founder reports these have not moved since approximately 24 October. Needs provider-side reconciliation.
- Remaining Telega balance **estimated $4.60** ($8.80 before the two paid placements less $4.20). As of 1 November the next candidate was Work from Home Online Jobs; **that older plan is superseded by the 7 November recommendation to pause all further Mellowtel traffic acquisition**. Verify live balance only if a future campaign is approved.
- Founder checked GA4 and reports **mobile users substantially outnumber desktop users**. Precise campaign × device counts are not yet supplied; do not invent percentages. This was the former Mellowtel constraint; future UIORI direction has not been selected and may be mobile-first.
- Live read-only GitHub/Supabase source review completed 1 November: verified the deployed `earning-activation` Edge Function (v13), the browser verification/heartbeat JavaScript, and the `record_participation_heartbeat_internal` SQL routine. This verifies implementation, **not** Mellowtel opt-in, paid requests, campaign-attributed signups, or live per-user activation totals.
- **Task 11 committed on 1 November** to GitHub `main` (final head `1e512131f5fcd32f6e6e709cb9a5538bbc97e610`): keep hero description, update benefit card/signup text, and add mobile-only dashboard guidance for not-connected accounts. Four source files read back and verified. Targeted Chromium render previews at 320, 390, 768, 1440 px showed no horizontal overflow; live authenticated production-device QA has not been independently performed.
- **Loading polish committed on 1 November** to GitHub `main`, SHA `0c42c14cffdfcb207d78aad350ec0bc4011c16ae`: replaces the member app-content opacity blank with scoped shimmer on requested account/progress data; member dashboard, Earn, Wallet, Settings and admin Overview/Users/Withdrawals/Reviews/Settings are covered. Admin authorization visibility gate remains intact; no Supabase schema or provider changes. All six modified JS modules passed syntax validation. Isolated Chromium skeleton render/transition QA passed 320/390/768/1440 px; no live authenticated production-data session was tested.
- **7 November founder correction:** **STOP pursuing Mellowtel as UIORI’s business model**, rather than treating this as a temporary paid-ad pause. UIORI’s future identity can change after the business model is selected. Do **not** shut off existing connections or change current consent/payout claims without a separate migration decision. No production or provider account action taken; existing code remains unchanged.
- **New provider evidence (5 November):** Ali acknowledged persistently reduced earnings for most developers, said a recently hired engineer was working on request-routing algorithms, and said he was focused on sales. Ali separately reported an attempted malicious intrusion, precautionary shutdown of multiple services and credential rotation. These are company statements in founder-provided Discord screenshots; there is **no independent confirmation of a breach or UIORI-specific root cause**. Founder reports Mellowtel dashboard login failing from around 5–6 November and still no answer to the private group message sent 1 November or earlier support email.
- **Business model decision path (updated 7 November):** Founder rejected direct B2B buyer outreach/manual AI-evaluation services and does not want to be limited to a publisher/offerwall broker. Explore an **independently owned monetization network or product** in AI/crypto/ads/data/compute with direct onchain or self-service customer payments, legitimate contributor rewards and no unnecessary institutional onboarding. This is **brainstorming only**, not a business-model selection. No site/backend changes.


## Task register

| # | Status | Task | Decision / next evidence |
|---|:---:|---|---|
| 1 | ✓ | Stable UIORI frontend, signup, accounts and earnings flow | Preserve existing architecture; do not add a parallel mobile product. |
| 2 | ✓ | Restore, consolidate and deploy GA4 | Shared external JS; founder confirmed Realtime. |
| 3 | ✓ | Launch two Telega 1/24 placements | `@from_work_home` $3 and `@earnwithchi` $1.20 on 30 Oct. Both finished. |
| 4 | ✓ | Review Telega PDFs and GA4 | $4.20 spend; 62 reported unique clicks; 44 Telegram paid sessions (broader report period). Fake traffic **not proven**. |
| 5 | ✓ | Inspect Mellowtel complaints and dashboard | Frozen requests need provider follow-up; **active supporters means opted in AND online now** per Mellowtel's June 14 explanation. |
| 6 | ✓ | Review Mellowtel people, company and public claims | Ali's exact legal identity/title unverified. Group members: Ali, Muhammad Awais, Moeez, UIORI founder; others' roles not verified. |
| 7 | ✓ | Review existing verification and signup code | Extension presence/activity checks + 10-minute records exist; signup lacks prominent pre-registration desktop requirement. |
| 8 | ✓ | Revise the private Mellowtel group introduction | Technical description checked against GitHub/Supabase; revised for natural Discord wording; sent by founder. |
| 9 | ✓ | Historical Telegram targeting decision | Last measured candidate was `@from_work_home`, but **all further paid Mellowtel acquisition is now paused** (7 Nov). |
| 10 | ◐ | Establish mobile share in GA4 | Founder confirms mobile majority; still need exact **Oct 30–31 campaign × device** breakout if available. |
| 11 | ✓ | Explain desktop requirement in landing card, signup, and mobile dashboard | Four existing source files edited and committed 1 Nov; no CSS added. Targeted Chromium layout preview passed 320/390/768/1440 px; GitHub source read-back passed. |
| 12 | ☐ | Reconcile UIORI signup/connection categories | Provider-authoritative opt-in/request information still missing; private Mellowtel API group sent 1 Nov, no reply reported by 7 Nov. |
| 13 | ✓ | Send the Mellowtel API group introduction | Founder confirmed sending the final simplified message on 1 November 2026. Await provider response; exact sent text not independently verified. |
| 14 | ◐ | Investigate frozen Mellowtel requests and earnings | **5 Nov Ali acknowledged broad revenue/routing failures**; engineer hired. Stronger evidence of systemic issues, but UIORI-specific 452-request freeze remains unresolved. |
| 15 | ☐ | Confirm Mellowtel allows user reward sharing | Get explicit consent/revenue-sharing rules and trustworthy evidence for eligible payouts; don't assume SDK earning statistics are user income. |
| 16 | ◐ | Implement desktop clarification and verify conversion impact | Task 11 done; effect unmeasured. **Do not run another Mellowtel campaign during provider reassessment.** |
| 17 | — | Further paid Telegram acquisition for Mellowtel | **Stopped as a strategic path on 7 Nov**; no additional Mellowtel campaigns planned. Prior ads finished; existing product untouched. |
| 18 | — | Native mobile app / Bright Data SDK | Not selected. Separate product/security/distribution undertaking; no mobile-web shortcut. |
| 19 | ✓ | Message Siege App privately about distribution and retention | **Sent by founder on 1 November** after adjusting wording. Await reply; do not send follow-up now. No outreach to Ayush planned. |
| 20 | ✓ | Replace member/admin blank loading with scoped shimmer placeholders | 17 existing files committed to `main` (SHA `0c42c14`); labels/cards remain visible, account/progress/provider/admin async values shimmer until resolved; admin access gate preserved. Isolated Chromium 320/390/768/1440 QA and six JS syntax checks passed. Full signed-in production browser QA not independently available. |
| 21 | ✓ | Reassess Mellowtel as a revenue dependency | 5 Nov Discord statements + ongoing access/support issues assessed; stop pursuing Mellowtel as the planned business. **Not a fraud finding**; unresolved provider-specific metrics remain Task 14. |
| 22 | ✓ | Identify a potential AI-buyer use case | Preliminary research supports **verified human evaluations / AI answer QA** as a real service category. No evidence that UIORI has a buyer yet. |
| 23 | — | Buyer-first AI answer QA pilot | **Rejected by founder 7 Nov.** No small-company outreach, custom B2B selling or bespoke evaluation marketplace for this project. |
| 24 | ☐ | Mellowtel exit and user-obligations plan | Strategy stopped; provider integration still live until an explicit, safe exit/rebrand decision. Preserve balances/history, consent distinctions and existing user obligations. |
| 25 | ◐ | Research automated funded tasks / offerwall business | Real publisher API and survey providers verified; no approval, actual user-country inventory or payout eligibility confirmed. See new 7 Nov research below. |
| 26 | ☐ | Verify single-provider publisher eligibility and payout route | Prioritize individual-publisher onboarding, PH eligibility, supported user countries, cash reward authorization, reversals, minimum payout, timing, accepted funding method and KYC/tax terms. |
| 27 | ☐ | Select the revenue engine before changing UIORI | **Expanded scope:** compare owned AI/crypto/data/ad/protocol models as well as offerwalls; no first provider chosen. Rebrand only after revenue source and economics are validated. |
| 28 | ✓ | Research independently owned network and direct-wallet revenue models | Primary-source scan of x402 paid AI APIs, agent discovery, self-service onchain bounties, crypto tools, DEX integrator fees, open ad servers, decentralized compute/storage, and Bittensor/Hivemapper. See new section. |
| 29 | ☐ | Test whether a direct-paid crypto/AI utility has actual demand | Research 1 useful, differentiated result/API; verify likely users and willingness to pay, operational cost, wallets and jurisdiction. No deployment or assumptions that agent-discovery equals sales. |
| 30 | ☐ | Evaluate a self-service task/human-answer network | Determine who deposits USDC, what verified output is purchased, how submissions are checked, refund/reversal rules, and lawful handling of customer/participant funds. Avoid blind manual buyer outreach. |
| 31 | ☐ | Evaluate own ad network vs decentralized protocol / infrastructure models | Compare realistic access to advertiser demand, ad fraud, hardware requirements, token/collateral costs and cash-versus-speculative emissions; reject unsupported user-income claims. |

## Campaign evidence — completed 30–31 October

| Measure | Work from Home Online Jobs `@from_work_home` | Money Making Opportunities `@earnwithchi` |
|---|---:|---:|
| Telega order | #4341470 | #4341469 |
| Cost | $3.00 | $1.20 |
| Reported 24h post views | 421 | 425 |
| Link clicks | 57 | 9 |
| Unique link clicks | **53** | **9** |
| CTR reported by Telega | 13.54% | 2.12% |
| Cost per unique click (calculated) | $0.057 | $0.133 |
| Manual UTM campaign | `from_work_home_test1` | `earnwithchi_test1` |

GA4 report covers **25–31 October**, not just these exact placements:

- **78 active web users**, 75 new users, 1,061 events across all channels.
- **44 sessions** with session source/medium `telegram / paid_post` and **42 active users** whose first user source/medium was `telegram / paid_post`.
- 40 signup-page **views**, 81 Earn-page **views**, 70 dashboard **views** across *all* acquisition channels. These **are not registrations or activations**.
- **0 GA4 key events configured/reported** in the supplied pages report; neither campaign's actual signup-to-activation count is available in the exports.
- Two-channel total: **$4.20**, 846 reported post views, **62 unique link clicks**. GA sessions do not reconcile one-for-one to click counts because of tracking, users, redirects and reporting windows.
- Work from Home converted more reported views into clicks; Money Making had all 425 reported post views counted in the first hour, an abnormal spike worth noting but **not proof of automation**.
- Top GA countries include India (24 active users), China (8, with zero engaged sessions in that row), Philippines (6), Ghana (5), Kenya (5). Country distribution alone does not identify source or bot status.

**Historical interpretation as of 1 November:** There was measurable website traffic, but human quality and provider opt-ins were unproven. Mobile users were the majority by founder report. The former candidate was `@from_work_home`; **superseded on 7 November by a pause on all paid Mellowtel traffic acquisition**.

## Technical / provider investigation

- **Live code verified 1 November:** `assets/js/lib/mellowtel-verification.js` probes the extension IDs for exposed `pascoli.html`/`meucci.js` resources and observes `iframe[data-id="data-mllwtl-frame-crwl-ml"]` with `MutationObserver`. `assets/js/components/contribution-heartbeat.js` sends 10-minute heartbeat checks and handles paused-account recovery; `assets/js/pages/earning-activation.js` manages setup, status, and reconnection. Supabase `earning-activation` (v13) passes browser-reported signals to the `record_participation_heartbeat_internal` database routine. These **client-reported checks are not provider-authoritative opt-in or request evidence**; activity iframe observation is not a guaranteed count of paid requests.
- A competent **full-stack / integration engineer** can build this; integrating UI, auth, states, validation and periodic server records is substantive work, but it is not a novel provider-grade anti-fraud system. Best professional positioning: **integration engineering / developer experience / solutions engineering**.
- Mellowtel Discord evidence: a developer (**Siege App**, 4 September) reported declining revenue despite growing active supporters. Siege App said it has a **Windows Electron app and browser extensions**; its Windows app reached over 100 active users in some periods. An `Arsi` representative (7 September) attributed weakness partly to seasonal request demand and uneven routing toward larger integrations. A 4 October thread records other users seeing zero successful requests after approved integration. Other screenshots show payout-response delays. These are real complaints, **not proof of fraud or of the cause of UIORI's frozen 452 requests**.
- **Important metric definition (Mellowtel support, 14 June 2026):** Dashboard Active Supporters are *both opted in and currently online with an enabled extension*. Support explicitly gave the example of 118 weekly active extension users but only 6 opted-in users online at the instant of viewing. Therefore `31 Connected` in UIORI and `1 Active Supporter` in Mellowtel are **different populations/definitions**, not automatically a bug.
- **Earnings claims:** On 3 October, Discord user **Ayush** said a **$329.29 withdrawal was still pending** and another **$100.24 withdrawal had been requested**. These are not confirmed payouts, cannot be interpreted as monthly revenue, and the screenshots do **not** identify Ayush's product or whether it uses an extension, desktop app, or another integration. Developer **Mukul** mentioned a browser extension and 118 weekly active users. Do not imply those figures are earnings benchmarks.
- **People and relationship:** Public Mellowtel author **Arslan Ali** wrote official technical rebuttals; he is also publicly listed as an Olostep co-founder alongside **Hamza Ali**. The Discord contact **Ali** (handle starts `hmz_`, crown shown in group) created the 4-member `Mellowtel API` group on **31 October**, after the 26 October DM. The user-supplied member list shows **Muhammad Awais, Ali, Moeez, Omari West**. **A crown icon does not verify founder status**, and neither Awais nor Moeez has a verified technical role from those images. Ali's September 18 message says he was handling commercial contracts, described limited dedicated support capacity, and publicly invited people interested in **Discord moderator work** to DM him. Do not turn a technical API introduction into a job request.
- **Funding:** No publicly announced **Mellowtel-specific funding round** identified. Olostep is separately venture-backed; public investor **Vento** confirms a portfolio investment. Do not conflate the companies' funding or claim Mellowtel is self-funded.
- **Security/compliance:** Independent reporting raised significant opt-in, browser-header and scraping risks in 2025; Mellowtel disputes parts of the reporting and says it strengthened quarantine/review enforcement. Its security page says **no independent audit has been published**. Consent/opt-out and transparent disclosures are essential, especially for a rewards-oriented distribution model.
- **Mobile:** Mellowtel markets Flutter/native mobile integration, and Bright Data has Android/iOS SDK options. Neither makes the current desktop-extension-only UIORI flow work directly in a mobile browser without appropriate software. Do **not** create a mobile app simply to rescue this cohort; first verify audience/device and partner economics.
- Support email dated 25 October concerned the duplicate Mellowtel account, **not** the 452-request freeze; no reply shown by 1 November. The private API group began 31 October; a lack of reply by the next day is not strong evidence about team competence.

## Website onboarding clarification — implemented 1 November

- **Landing `index.html`:** Hero description preserved exactly. In the existing **You choose when it starts** benefit card, replaced supporting text with: `Earning stays off until you activate it on a laptop or desktop with Chrome or Edge.`
- **Signup `signup/index.html`:** Existing introduction now says: `Create an account on any device. To start earning, use Chrome or Edge on a laptop or desktop.` Registration remains available on phones.
- **Dashboard `dashboard/index.html` + existing `assets/js/components/account-access.js`:** Added `data-uiori-earning-hint` to the existing earning status helper and updated its text for mobile clients with `not_connected` status to `Use a desktop to start earning`. Desktop original helper remains `Start whenever you are ready`.
- **Mobile dashboard inactive/not-connected info note:** `Your account is visible, but earning stays locked. Finish setup on a laptop or desktop with Chrome or Edge.` Original desktop note retained. Existing pending, paused, active, review, and restricted messages were not changed.
- No inline styles/scripts, `!important`, CSS overrides, new UI components, auth-flow changes, or Supabase changes. Commits (in order): `10e832983b28cfd4501a9963a7eba0293a8c52c0`, `5f27e6cffb47c5230294564f3ced4e914e0ea2f1`, `b666a66fabd04ec412d1590d05519159c5d2ebb4`, `1e512131f5fcd32f6e6e709cb9a5538bbc97e610`.
- Verification: four updated files re-fetched from GitHub and matched the edits. Rendered targeted affected sections in headless Chromium at 320, 390, 768, and 1440 px: no horizontal overflow; the landing card, signup heading, and dashboard note/helper fit. **This was a targeted representative render, not full production authenticated browser QA.**

## Outreach status — 1 November

- **Siege App direct message: SENT.** Founder confirms sending the distribution/retention message after personally adjusting the wording. The exact sent text is not independently available. Wait for a response; do not contact Ayush as part of the current plan.
- **Mellowtel private API group: SENT (founder confirmed 1 November 2026).** Four participants: Ali, Muhammad Awais, Moeez, and UIORI founder. Precise internal roles unverified. Message described browser-side extension/resource/iframe checks and Supabase connection states, then asked whether the API can confirm actual Mellowtel opt-in and requests. Exact sent wording/attachments not independently verified.

## Private Mellowtel API group — sent; provider response pending

Founder confirmed sending the simplified introduction on **1 November 2026**. Prior draft in V14 was revised again to remove internal engineering jargon and suspicious framing. It mentioned identifying the extension via exposed files, checking an activity iframe, and connecting those client observations to a Supabase backend for connection/pause/reconnection states. It asked whether Mellowtel's future API will provide **provider-confirmed opt-in and request delivery signals**. The exact sent text was not independently inspected. Do not send a duplicate message.

**Technical limitation:** The current UIORI signals establish browser-observed evidence only; they do not prove server-side opt-in or paid requests. The API question remains open.

**Professional context (not for outreach):** Ali previously invited interest in Discord moderator work; no verified engineering or support vacancy. Do not treat the API conversation as a job application.

## Discord evidence about zero/frozen requests — verified 1 November

- **4 October:** Bimbimbom reported zero "Successful Requests Handled" after a full day of testing with an approved integration ID; OreN reported the same.
- **6 October:** Ali asked Bimbimbom and OreN to DM their **integration ID/configuration key and product link**, and said: "You should see requests if they were approved so it's strange". This was not a public root-cause diagnosis.
- **7 September:** Arsi told Siege App that declining requests reflected two broad factors: seasonal demand reductions and request routing that sent a large share to certain big integrations; improvements were planned.
- **UIORI:** 452 recorded requests and $0.1238 lifetime earnings reportedly stopped moving around 24 October. No direct provider investigation of UIORI's configuration or request routing is yet evidenced. **Task 14 stays pending**, even though comparable complaints are confirmed.

## Task 11 — source changes completed

Existing homepage and signup paragraphs were edited at source. The user opted to keep the hero description unchanged and instead clarify the highlighted benefit card. Existing dashboard state logic now provides mobile-specific setup guidance for inactive/not-connected users; the original desktop note and helper remain. See **Website onboarding clarification — implemented 1 November** for wording, file paths, commit SHAs, and the honest scope of render verification. Task 11 is checked. Task 16 remains partial until the next campaign can measure the signup→activation effect.

## Side task 20 — dynamic-data shimmer, implemented 1 November

**Intent:** Adopt the scoped content-loading effect shown in the founder's short Mellowtel and Supabase recordings, rather than showing a blank member page during account resolution.

**Source change:** Existing member-page `app-auth-loading` CSS no longer sets the entire `.app-content` to `opacity: 0`. The CSS uses one shimmer animation restricted to values awaiting identity, progress, wallet/earning status, or payout-settings data. Appropriate loading flags are added to existing member-page body classes, and removed by the existing account/data request functions. Inactive members receive their finalized locked values; active members get backend values; mobile/desktop status wording remains controlled by the existing account-state JS. Static section headings and card labels do not shimmer.

**Admin change:** Existing `/admin/`, `/admin/users/`, `/admin/withdrawals/`, `/admin/reviews/`, and `/admin/settings/` pages load their stats, status fields and table placeholders as shimmer surfaces. The `admin-auth-loading` visibility gate is **not removed**: unauthorized visitors must not see the admin UI before access is resolved. The shimmer starts when the authorized shell is revealed and stops after the `admin-data` fetch resolves. Failed admin fetches now show a readable error instead of an indefinite placeholder.

**Commit:** `0c42c14cffdfcb207d78aad350ec0bc4011c16ae` — https://github.com/omariwest/uiori/commit/0c42c14cffdfcb207d78aad350ec0bc4011c16ae

**Verification:** The six changed JS modules passed static syntax compilation. A representative local Chromium member/admin fixture was rendered at 320, 390, 768 and 1440 px: shimmer states, transition to resolved text, no horizontal overflow, and the admin pre-authorization hidden state passed. These are **isolated component/browser checks**, not a live authenticated production account test. No change was made to Supabase or Mellowtel configuration.

## November 5–7 provider update and new AI revenue thesis

**Evidence from founder's new Discord screenshots (`241407.png`, `241408.png`, `241409.png`):**

- **5 Nov, Siege App:** Said earnings had been significantly lower for about a month without improvement.
- **5 Nov, Ali to Siege:** Agreed most developers were still affected; said his focus was customer deals and that an engineer hired the prior week was improving the routing algorithms. Expressed hope for improvement, but supplied no deadline or service-level commitment.
- **5 Nov, Mukul / Ali:** Mukul could not log in. Ali said a malicious actor had attempted to access their systems; said the attempt was blocked and several services were temporarily shut/sandboxed for credential rotation and environmental cleanup. **This is Ali's statement, not proof of compromise or independent incident verification.**
- **6–7 Nov, founder:** Reports dashboard access failures since about the previous day, no reply to private Mellowtel API group (~6 days since 1 Nov), and no reply to older support email (25 Oct, about duplicate account). No provider-side request/account diagnostic available.
- **Testimonial check (official Mellowtel homepage):** "Siege App" is quoted claiming multiple payouts. This is **provider-controlled marketing**, not independently verified payment evidence and **not evidence of collusion**.

**Decision:** Do not state Mellowtel is fraudulent or that funds were stolen. There is enough delivery, transparency and support risk to **stop promoting the model or buying acquisition traffic**. Keep the integration, user records and previous deployment untouched during evaluation. Resolve any future change to user-facing earning claims, consents and payout obligations before changing the production flow.

**What AI customers demonstrably purchase (primary-company evidence):**

- **Model and agent evaluation:** Quality and safety ratings, pairwise answer preference, factuality checks, usefulness and error identification, with reviewer checks; e.g., Prolific and Scale AI offer these commercially.
- **Managed data collection/annotation:** Task-specific, checked human data. Toloka sells curated expert assessments, and Defined.ai has formal partner programs for service suppliers. These providers already have trusted workforces, quality controls and procurement processes; their existence proves demand, **not that they will buy UIORI's supply**.
- **Bandwidth/web retrieval:** Genuine adjacent AI demand exists, but it is served by infrastructure/proxy networks and involves consent, reliability, abuse prevention and customer contracts. UIORI should not attempt to operate a direct residential-proxy network.

**Recommended exploration:** Offer smaller AI application developers a defined, buyer-funded service: independent people test a customer-support AI's answers, flag wrong or confusing responses and return evidence in a structured report. Start with a small **paid pilot and manual reviewers**, not a public points game. Buyer sets sample format, evaluator qualification and acceptance criteria; payment terms must cover contributors and review before any earning promises. A mobile-friendly task flow could eventually reuse UIORI identity, moderation, wallet/payout and progress systems, **but existing browser checks are not proof of genuine evaluation work**. Dedicated evaluator QA and task-level checks would be needed. Reusing user accounts for an unrelated AI service also needs clear, separate notices/consent.

**Hardest unsolved part:** Finding a paying buyer willing to trust a new, small supplier and obtaining usable evaluation tasks, not writing the frontend. A generic click-to-earn/data-labeling page without contracts creates a payout liability with no revenue.

**Possible validation route:** Start with a directly approached AI customer-support product team for a small paid evaluation pilot. Defined.ai's *AI Service Suppliers* partner program is a secondary channel, but has substantial company, ethical and operational vetting—**not a guaranteed quick signup**. Prolific/Scale/Toloka are evidence of demand and competition, **not leads already interested in UIORI**.

**External primary sources checked 7 Nov 2026:**

- Mellowtel official homepage / testimonial: https://mellowtel.com/
- Prolific AI human evaluation: https://www.prolific.com/ai
- Prolific evaluation buyer offerings: https://www.prolific.com/ai-task-builder
- Scale AI Data Engine: https://scale.com/data-engine
- Scale AI quality/verification practices: https://scale.com/blog/data-quality
- Toloka managed data and expert QA: https://toloka.ai/about
- Defined.ai partner program: https://defined.ai/partnership-programs
- Defined.ai supplier vetting terms: https://defined.ai/supplier-program

**Boundary:** This update is a business decision/research log only. No code, database, site copy, advertisements, wallet settings, marketing campaign or provider account has been modified in this session.

## 7 November 2026 — corrected direction: monetization network first, not B2B customers

**Founder's clarified objective:** UIORI is a small independent, user-facing business, not an AI-supplier agency. Telegram / Facebook groups can bring people to a mobile-compatible website where they perform **advertiser-funded** activities and get real, approved, withdrawable rewards; UIORI keeps an agreed spread. Retain login, user dashboard, Levels, CP points, streaks, $5 threshold, treasury/Disperse batch-payout concept, review controls, and responsive shell where possible. **No site changes during discovery.** The brand/identity change follows a proven earning engine, not the reverse.

**Earlier archive context:** Chat1 already classified this as a **Get-Paid-To (GPT) / rewarded CPA / offerwall** business, distinct from traffic exchanges and standard ad arbitrage. Chat6 selected a **self-custodial treasury → Disperse-style mass payment process**, not a custodial payment platform. Disperse can move funds **already in the wallet** to many recipients; it does **not** collect commissions, guarantee anonymity/zero legal obligations, or make a provider release earnings instantly. The previous AI-answer-QA pilot was the wrong business route and is now closed.

**Verified upstream networks and fit** (public publisher documentation examined 7 Nov; no UIORI account approval):

| Network | Real tasks / implementation | Publisher onboarding/payment reality | UIORI view |
|---|---|---|---|
| **ayeT Studios** | Web offerwall for browser users, rewarded games/offers, conversion callbacks | Publisher form allows **Person** rather than Business; billing required; **PayPal minimum $25** (other methods vary). Approval and eventual identity/tax requirements not guaranteed absent. | **First publisher eligibility to investigate**, because sole-individual registration and low payout threshold are documented. |
| **Lootably** | Hosted/iFrame offerwall and custom Offers API; approved/pending/rejected **signed webhooks** support correct reward states | Publisher **application/approval** required; public publisher payout minimum, methods and KYC obligations not verified from reviewed docs | Strongest technical candidate for precise reward accounting, conditional on acceptance and workable terms. |
| **CPX Research** | Web surveys, API, reward tracking | **PayPal/bank minimum $25; Bitcoin minimum $100**; payments according to agreed terms | Survey-only alternative; demographics, dropouts and geolocation constrain usable inventory. |
| **TapResearch** | Hosted web survey link and server postbacks; no native app required | Publisher payout and onboarding details not established here | Additional low-code survey alternative, not first integration. |
| **BitLabs** | Games, offer tasks, surveys, receipts; stateful callbacks and reversals | Requires workspace **verification** (may be denied); **$100 minimum, NET-30**; publisher payment information and signed agreement | Good later, too much onboarding/cashflow friction as first provider. |
| **Torox** | Rewarded offers, game/app acquisition; secure server-signed web wall | **$200 minimum; monthly NET-30; PayPal/bank and invoicing** | Reject for small early-stage cashflow. |
| **Adscend Media** | Rewarded offerwall/videos/surveys | PayPal **$50**, Payoneer **$50**, bank ACH **$100**; tax form and payment terms apply | Potential later; not first given paperwork/payment limitations. |

**Money chain, not wishful timing:** User completes action → provider reports **pending** → provider **approves** → UIORI records user reward as approved but preferably not withdrawable until cash is funded (or a deliberate reserve exists) → provider pays **UIORI** on its contract cycle → UIORI treasury holds actual funds → $5+ approved withdrawals batch paid after checks. A postback is NOT cash in the treasury. Provider chargebacks/reconciliation must be honored without making an unsafe negative-balance or unbacked-withdrawal promise.

**Economics illustration only, not a rate prediction:** If 100 genuine accepted actions each pay UIORI $1.00, gross provider revenue is $100. At a hypothetical 70% user share, $70 belongs to users, leaving **$30 before payout fees, chargebacks, acquisition, taxes and support**. At an individual $5 minimum, participants may take multiple actions to reach payout. No quoted offer rate or regional conversion rate has been established for UIORI.

**Own games/trivia as engagement, not fake income:** UIORI may eventually feature optional quizzes, educational puzzles, short stories or levels to make the platform useful. Unless an actual advertiser commissions a specific completed task, these do not automatically generate reward money. Ordinary display-ad inventory must not be used as a disguised cash-for-impressions/clicks scheme. Explicit user consent and advertiser permission for **incentivized traffic** are required; do not disguise bandwidth sharing or third-party offers as a harmless "cover" activity.

**Major practical limit:** The founder wants no business-registration/KYC-heavy process. **None of the researched networks has been verified as absolutely KYC-free or guaranteed to accept a small Philippine-based individual publisher.** Self-custodial Disperse-style payouts avoid a custodial outbound mass-payment processor but do not solve how fiat/PayPal commission income reaches the treasury, nor applicable tax/payment laws. The initial network must be checked for permitted crypto funding (if important), publisher eligibility and settlement timing **before** a UI build.

**Read-only implementation evidence:** Supabase UIORI (project `hnqrksegigrgtflswhzw`) currently has 87 `profiles` / 87 `reward_accounts` table rows, `reward_events`, `withdrawal_requests` and `payout_destinations`; no withdrawal-request rows at inspection. Existing GitHub `progress-data.js` handles available balance, CP points, streak and level presentation. Existing Edge Functions cover wallet/admin withdrawal/reviews; an offerwall would require separate verified server-to-server conversion accounting, deduplication, approved/pending/reversed ledger states and payout funding checks. **The current extension detection/10-minute heartbeat cannot validate advertiser offer conversions.** No tables or code altered.

**Primary sources:**

- ayeT individual publisher account: https://docs.ayetstudios.com/v/product-docs/dashboard-setup/account/creating-an-account ; payouts: https://docs.ayetstudios.com/v/product-docs/dashboard-setup/account/payments-and-billing ; web integration: https://docs.ayetstudios.com/v/product-docs/offerwall/web-integrations/web-offerwall
- Lootably offers API: https://documentation.lootably.com/docs/offers-api-guide ; publisher approval: https://documentation.lootably.com/docs/getting-started-1 ; signed conversion webhooks: https://documentation.lootably.com/docs/conversion-webhooks
- CPX payments: https://www.cpx-research.com/ ; publisher API: https://www.cpx-research.com/main/en/doc.php
- TapResearch web hosted link: https://supply-docs.tapresearch.com/docs/3.x/hosted-link/overview
- BitLabs verification: https://developer.bitlabs.ai/docs/getting-verified ; publisher payment: https://developer.bitlabs.ai/docs/payments-billing ; reversals: https://developer.bitlabs.ai/docs/survey-callbacks
- Torox terms: https://torox.io/terms
- Adscend Media publisher payment: https://helpcenter.adscendmedia.com/hc/en-us/articles/4407782481300-Payment-Information-and-Quick-Reference-Guide
- Google AdSense policy on rewarded vs non-rewarded inventory: https://support.google.com/adsense/answer/48182?hl=en
- Disperse source: https://github.com/banteg/disperse

**Next decision, not a deployment:** Compare ayeT's **actual publisher requirements and live offer inventory** with Lootably's **approval/payout terms**. Select only one provider and one real conversion type for the first funded test. No traffic purchase until an accepted event, settlement path and safe reward reserve can be proven.

## 7 November — wider strategic exploration: own the network, not merely a publisher account

**Founder clarification:** A GPT/offerwall is an intermediary model, not the desired endpoint. Founder wants to consider becoming the network itself (like a rewarded-ad network, AI-work network, crypto utility, or crypto-powered protocol): manage users, pricing, income, quality, treasury and $5 payout rounds independently; no direct B2B sales campaign, no forced business/KYC-heavy onboarding, no immediate UIORI changes. Founder explicitly invited wide-ranging research, not an early commitment to a single option.

**Fundamental economics:** Owning the system, payment wallet, frontend and smart contracts is achievable; owning *demand* is not. Real, externally funded revenue must come from purchasers of a service, data, advertising, storage/compute, or genuine transactions. Token emissions can also incentivize participation, but are **not equivalent to received stablecoin funds**. One thousand participants each reaching $5 is **$5,000 of payout obligations**; with a hypothetical 70% participant share, $7,143+ in funded gross receipts would be needed before other expenses. This is an illustration, not an expected earnings forecast.

### 10-model research longlist (rankings are preliminary judgments, not verified forecasts)

| # | Model, and what UIORI owns | Actual payment source | Fit / major blocker |
|---|---|---|---|
| 1 | **x402/MCP API and agent tools network**: UIORI owns useful endpoints, software, prices and receive-wallet | Agents/people pay USDC per completed call; x402 and Bazaar allow programmatic payment/discovery | Strong payment independence, low hardware needs. Discovery is **not** guaranteed demand; quality and API variable costs matter. |
| 2 | **Direct-paid crypto utility**: users pay for portfolio receipts, structured verification/audits, or a specialized research task | Customer's onchain USDC purchase | Good solo-founder product possibility; must beat available free tools and avoid unaudited financial assertions. |
| 3 | **AI agent → human answer network**: agents request verified human judgments through UIORI | Agent prepays per accepted task, UIORI splits funded receipts with reviewers | Excellent fit for existing member/CP/withdrawal UX, but no proven paying agent volume or anti-abuse method yet. Distinct from rejected manual B2B outreach. |
| 4 | **Crowdsourced, verifiable niche data network**: contributors create regularly updated records; UIORI owns database/API distribution (subject to rights/consent) | Agents/developers pay to query high-value datasets | Potential recurring data sales rather than once-per-task; novel data, quality and buyers unproven. Inspired by Hivemapper, not a proposal to launch a token. |
| 5 | **Self-service onchain bounties/task exchange**: projects fund jobs in USDC escrow; UIORI runs discovery, verification, and fee logic | Campaign deposits from self-service customers | True marketplace operator, no publisher gate; cold-start demand, fraud/refunds and regulatory review if controlling others' funds. |
| 6 | **Crypto wallet tools + transaction fees**: useful interface with transparent trading fee wallet | Real swap users; 0x documents integrator swap-fee receipt | Directly earned on completed user transactions, but depends on 0x liquidity/API, genuine volume, and local crypto rules. Trader acquisition is not the same as recruiting reward seekers. |
| 7 | **Independent niche ad network / open ad server**: run own ad server, matching and direct checkout; Adshares has open-source protocol examples | Advertisers' actual prepaid budgets | Software ownership possible. Hardest issues are real advertiser budgets, legitimate non-incentivized inventory and fraud prevention. No browser-ad-click reward promises. |
| 8 | **Distributed CPU/GPU AI compute network**: schedule jobs across real user hardware; set service fee | Compute requesters pay per fulfilled workload | Decentralized compute is real (Golem, Akash), but low-end/mobile web participants lack usable capacity, trust and reliability; significant engineering. |
| 9 | **Distributed storage and delivery network**: customers buy available TB-month and egress | Storage customers' usage payments | Hardware/uptime requirements; Storj's 1 Sep 2026 published satellite rate is $1.35/TB-month storage plus usage-based transfers, not a general $5 mobile-user earning engine. |
| 10 | **Crypto-incentivized own protocol / Bittensor-style subnet**: operator specifies contribution scoring and a reward token system | Token emissions/stake demand; potentially product fees later | Highest apparent control but high cost/speculation. Bittensor mainnet subnet registration requires costly nonrefundable/locked TAO and does not guarantee emissions. Reject as initial small-budget model. |

### Strongest original combination to research, not yet recommended for build

**UIORI as a pay-per-result network for AI agents and crypto tools:** A computer/agent requests a clearly specified result and prepays USDC. Verified contributors perform only work that a customer or system can score; the platform returns a structured result and credits users only against real settled funds. A second tier sells high-quality, reusable dataset/API answers via x402/MCP (so the same verified work could produce repeat revenue). Keep Points/Level/Streak separate from cash. **The central unproved assumption is that agents will pay for this data or human effort.** Coinbase Bazaar provides discovery, not customers or automatic task orders. Avoid using this as a disguised advertisement, privacy-invasive bandwidth service or free crypto-token reward.

### Source-grounded feasibility details

- **Direct machine payments:** Cloudflare x402 documentation describes HTTP 402 payment-gated API requests that settle to an onchain merchant address, with a facilitator that verifies/sends pre-signed transactions rather than holding funds. Coinbase's Bazaar MCP lets agents discover paid endpoints. Chainalysis' June 2026 report warns that substantial early x402 activity was driven by memecoin farming; transaction counts are not dependable demand forecasts. Sources: https://developers.cloudflare.com/agents/tools/payments/x402/ ; https://docs.cdp.coinbase.com/api-reference/v2/rest-api/x402-facilitator/bazaar-mcp-server ; https://www.chainalysis.com/blog/x402-agentic-payments-adoption/
- **Crypto transaction income:** 0x publishes integrator `swapFeeRecipient`, `swapFeeBps`/`swapFeePpm` and `swapFeeToken` parameters to route a disclosed fee to the integrator's wallet; it requires API access and actual transactions. Example: 0.5% on $100,000 genuine volume is $500 gross, **not** guaranteed or sufficient for many $5 withdrawals. Source: https://docs.0x.org/evm/0x-swap-api/guides/monetize-your-app-using-swap
- **Ad network operator option:** Adshares publishes protocol documentation for its open-source AdServer and ad-payment/matching ecosystem, but this does not verify active demand or revenue for a new UIORI ad server. Sources: https://adshares.net/adserver ; https://adshares.net/protocol
- **Real crypto reward-network analogy:** Hivemapper pays HONEY for map coverage, editing/AI training and customer map consumption, demonstrating contributor rewards linked to an actual product; some payouts are newly minted tokens, not funded stablecoin revenue. Sources: https://docs.hivemapper.com/ ; https://docs.hivemapper.com/honey-token/earning-honey/reward-types/
- **Compute/storage hard limits:** Golem providers sell CPU time for GLM to requesters. Akash providers need Linux servers/cloud operations and, for GPU workloads, suitable NVIDIA hardware. Storj pays for **used** storage/bandwidth, uses USDC, with an initial earnings holdback and possible KYC/tax paperwork. Sources: https://docs.golem.network/docs/providers/provider-faq ; https://akash.network/docs/providers/getting-started/hardware-requirements/ ; https://storj.dev/node/payouts ; https://www.storj.io/legal/supplier-terms-conditions/
- **Own subnet cost:** Bittensor subnet registration uses variable TAO locking/burn costs and requires ongoing validation, reputation/stake/emissions management; no guaranteed return. Sources: https://bittensor.ai/learn/subnet-development/launching ; https://www.bittensor.com/docs/guides/mining
- **Reject the old 2000s cash-for-ad-interaction shortcut:** Google explicitly disallows cash, crypto and gift-card rewards for AdMob rewarded ad units; it also prohibits paid-to-click and other artificially incentivized nonrewarded views. Separate trivia can add real product value but doesn't create advertiser funding by itself. Sources: https://support.google.com/admob/answer/7313578 ; https://support.google.com/adsense/answer/48182
- **KYC/legal boundary:** A self-hosted wallet and x402 can allow direct crypto collection without *protocol-level* merchant onboarding. This **does not prove the business is legally KYC-free**, especially if UIORI holds third-party escrow, operates a crypto trading venue, or transfers virtual assets as a regulated service. Philippines SEC CASP MC Nos. 04/05 (2025), and BSP VASP regulations are relevant; exact legal classification depends on functions and market. Do not conflate selling one's own digital service for USDC with acting as a custodial exchange or payments intermediary. Sources: https://www.sec.gov.ph/mc-2025/sec-mc-no-04-series-of-2025the-sec-rules-on-crypto-asset-service-providers-sec-casp-rules/ ; https://www.sec.gov.ph/pr-2025/sec-issues-rules-on-crypto-asset-service-providers/ ; https://www.bsp.gov.ph/Regulations/Issuances/2021/1108.pdf

### Decision boundary and approach

**No winner selected.** First distinguish (A) direct-to-wallet paid API/crypto products, which have simple money collection but not automatic worker demand, from (B) self-service USDC-funded contributor networks, which could directly support 1,000 paid users but must solve the two-sided customer/task-liquidity problem. Research narrow, verifiable buyer demand and realistic funding for one candidate from each family before any product/identity change. Do not create or promise a UIORI token to cover unbacked $5 balances. Preserve old user liabilities and old consents if rebranding.

## Source links / evidence

- Local Telega PDF reports `4341470_analytic.pdf` and `4341469_analytic.pdf`, provided 1 November 2026.
- GA4 CSV exports `Reports_snapshot.csv`, `Pages_and_screens_Page_title_and_screen_class(1).csv`, `Demographic_details_Country(1).csv`, `Demographic_details_City.csv` (25–31 October 2026).
- Screenshot archive `Screenshot 2026-11-01 165033.zip` (UIORI admin, Mellowtel Analytics, Discord discussions, API group and founder support email). Especially June 14 dashboard-metric explanation, September 4 Siege App note, October 3 Ayush withdrawal requests, September 18 Ali commercial/support explanation.
- Additional user screenshots `Screenshot 2026-11-01 151319.png` and `Screenshot 2026-11-01 151336.png` show the four-person API group member list; identities and roles remain unverified beyond visible handles/names.
- UIORI GitHub: https://github.com/omariwest/uiori ; especially `/signup/index.html`, `/assets/js/lib/mellowtel-verification.js`, `/assets/js/components/contribution-heartbeat.js`, `/assets/js/pages/earning-activation.js`.
- Mellowtel: https://www.mellow.tel/about ; https://www.mellow.tel/privacy-security ; https://www.mellow.tel/terms-and-conditions ; https://www.mellow.tel/blog/mellowtel-response-ars-technica-claims .
- Olostep founders: https://www.olostep.com/ai-instructions ; investor announcement https://www.linkedin.com/posts/vento-ventures_were-excited-to-welcome-hamza-ali-and-arslan-activity-7417163112195313665-6gZ9 .
- Independent coverage: https://arstechnica.com/security/2025/07/browser-extensions-turn-nearly-1-million-browsers-into-website-scraping-bots/ .
- Bright Data mobile/native SDK: https://help.bright-sdk.com/hc/en-us/articles/16569483571857-What-are-the-supported-platforms ; https://help.bright-sdk.com/hc/en-us/articles/16677662220817-Android-SDK-Integration-Guide .

**Decisions recorded (7 November, updated V20):** The founder stopped Mellowtel as the planned business direction, while leaving the live integration untouched pending a proper exit. Direct B2B AI-buyer outreach and buyer-first pilot (Task 23) are closed by decision. GPT/CPA offerwalls remain an historical researched option, but independent paid API/crypto product, agent-human network, onchain marketplace, ad-server and infrastructure models are now explicitly in scope (Tasks 28–31). No model was selected and no approval, demand, guaranteed revenue, or KYC-free status is assumed. Preserve all previous task history, current accounts, reward ledger and obligations; no production changes made.
