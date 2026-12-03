# UIORI Telegram Business Plan — V67

**Updated:** 3 December 2026, Philippines time  
**Project:** UIORI  
**Canonical handoff status:** CURRENT, LIVE OPERATING PLAN  
**Supersedes:** V66 (3 December 2026)

Read `UIORI_IDENTITY.md` first. This is the current versioned plan, not a historical transcript. The four-task editorial and cadence upgrade is complete. Keep this V67 file as the current operational handoff until a concrete new engineering task is approved. When a new task is delivered and verified, create V68; preserve V67 and all older versions. Older plans V61, V38, and legacy task sheet V20 are historical context.

## Current decision

**Normal cadence upgraded after editorial quality work.** Target **two useful normal posts per active owned channel per day**, twelve hours apart in predefined windows, **not** four posts per day at six-hour intervals. Maintain the existing urgent lane completely independently. A source-backed original explanation or useful educational piece should add practical value, not padding.

Telegram introduced a text-first News Feed on 2 Dec 2026 with early Premium rollout. Its founder described original and educational content as a focus. **No verified ranking formula, mandatory image requirement or guaranteed organic benefit exists.** Track results instead of claiming an algorithm advantage.

**Paid acquisition is paused** while measuring the new discovery opportunity and learning from weak prior conversion. Do not spend the remaining Telega balance without a new founder decision. Continue normal production publishing.

## Verified production snapshot (3 Dec 2026)

- `omariwest/uiori` on `main`; Supabase `hnqrksegigrgtflswhzw` healthy.
- Marketplace frontend, advertiser account/campaign/billing/admin flow implemented; NOWPayments invoice/IPN handling deployed. No confirmed genuine funded advertiser transaction.
- **10 active owned channels** and **33 content source records / 61 source mappings**.
- **365 published posts** in backend; **91 posts in the last 7 days**. Ordinary channels mainly receive about 8 posts/week, with some additional urgent posts.
- Normal worker `editorial-worker` **v26**, normal cron remains every 2 hours. **Audience-local scheduling** now controls the two daily windows and maximum two normal posts per channel local calendar day, with 11-hour minimum spacing. Kenya uses Africa/Nairobi, Nigeria Africa/Lagos, Indonesia Asia/Jakarta and India Asia/Kolkata, targeting 9 AM and 9 PM in those locations (India typically 9:30 AM and 9:30 PM with two-hour cron). General channels use America/New_York, including daylight saving, with staggered slots near 7–10 AM and 7–10 PM US Eastern. This replaces the UTC-day quota and previous hardcoded UTC hours.
- `telegram-publisher` **v12**; cron every 5 minutes. Currently publishes via Bot API `sendMessage` (text only); photo publishing is *possible with Telegram*, but **not implemented in this worker**.
- Urgent monitoring runs every 5 minutes through the editorial worker. Keep its freshness, relevance, publication bypass and independence from normal quotas.
- **3 historical failed queue rows** from 21 Nov (Gateway Timeout); no evidence here of a continuing outage. 1 expired payment; 1 cancelled campaign.
- Admin **UIORI Checker** is live, including observable reach metrics and audience intent warnings; backend `channel-checker` **v7**.
- Initial Telega `@ETHIO_TECH_NET` pilot produced zero gained subscribers as reported in the latest project conversation. Do not invent the results of other potential placements.
- A Supabase warning for disabled leaked-password protection remains a previously accepted Free-plan limitation; do not pay for an upgrade solely to clear it.
- FPL side project stays untouched. The legacy Mellowtel business is closed.

## Completed foundation

- [x] Replace old rewards model with Telegram advertising marketplace.
- [x] Build public marketplace, advertiser login, campaign, billing, admin and legal/support flows.
- [x] Implement NOWPayments invoice and signed IPN state handling.
- [x] Launch 10 UIORI-owned channels with one editorial backend and bot.
- [x] Deploy normal automatic editorial, evergreen fallback, meme lane and independent urgent news lane.
- [x] Build private UIORI Checker and later add audience intent analysis.
- [x] Review first Telega placements and identify the gap between channel reach and relevant subscriber conversion.
- [x] Establish stable identity and initial plan index in GitHub, preserving project context.
- [x] Restore historical markdown plans V20, V38 and V61; establish this numbered V62 as the current live tracker and preserve version history.

## Editorial voice and reader psychology: permanent quality rule

The live `editorial_settings.style_prompt` already instructs the bot to write like a sharp human Telegram editor, using audience-specific psychology and truthful hooks. It prohibits normal-word hyphens, em/en dashes, slash style wording, generic AI copy, fake urgency, repetitive templates, filler conclusions and forced emoji ladders. The worker currently **does not consume that stored prompt as a generative AI instruction**: it is a deterministic editorial system, not an LLM. Its enforceable rules reside in `cleanProse()`, the post renderer and `passesStyle()`. V18 removed the generic conclusion and unsupported reward fields, and strengthened the style filter; this is a factual improvement, not proof that all output now sounds human. Task 2 added a curated human-written educational bank and rotating selection within the deterministic worker; it does not use an external AI service. Never mistake a saved style prompt for a running LLM.

Use human language, a concrete detail and a reason relevant to that channel's actual reader. Build honest curiosity, recognition, utility and risk reduction, without manipulative cliffhangers or fake promises. Avoid formulaic post openings and repeated concluding slogans. Regional content should be genuine localization, not an imported headline with a country tag. Do not claim Telegram rewards this style algorithmically; measure actual views and retention.

## Completed editorial engineering workstream (4 of 4 verified)

- [x] **1. Remove robotic filler and unsupported opportunity labels.** Deployed `editorial-worker` v18. Replaced the generic normal-post angle and opportunity boilerplate with factual headline and non-identical source description, source attribution and URL. Expanded the existing style validator. Verified deployed source; no cadence or urgent changes. **Pending real-post QA remains in Task 4**; no claim of live post quality improvement until observed.
- [x] **2. Original educational content.** Deployed `editorial-worker` **v20**. Replaced repetitive five-post evergreen fallbacks with **16 individually written practical lessons for each of nine non-meme channels** (144 total), in the correct channel language and audience context. Kept seven existing memes and added nine original practical humor posts (16 total). The worker checks actual published text from the last **14 days** to avoid quick recycling, and prefers original educational content after sourced posts, while looking for a sourced item after education and using education when no source is available. No new database tables, external AI service, frontend styles, image flow, cron or extra bot. The urgent publishing path and normal 22-hour window remain unchanged. Verified deployed function code, bank uniqueness/style, and simulated 60 consecutive calendar days per channel without a repeated selection inside the 14-day guard. **Real post delivery and channel display remain to be verified under Task 4.**
- [x] **3. Double normal cadence with protected slots.** Originally deployed in `editorial-worker` **v23**, corrected to audience-local scheduling in v25 and preserved in v26. Normal posting now uses two daily UTC windows per channel, exactly 12 hours apart, with an 11-hour minimum separation, max two normal posts per UTC calendar day, and a pending/publishing guard. Urgent, sponsored, directory and historical seed messages do not consume normal quota. Worker still runs every 2 hours, and publisher and urgent jobs retain their previous schedules. Regional channels receive approximately 9 AM and 9 PM local postings: India 9:30 AM/9:30 PM, Indonesia, Nigeria and Kenya 9 AM/9 PM. The busiest normal worker invocation has 3 eligible channels, under the configured limit of 5. Expanded the curated library from 16 to **32 unique lessons for each of 9 channels (288 total)** and memes from 16 to **32**, supporting the existing 14-day duplicate safeguard at the new frequency. A 60-day deterministic selection simulation produced 120 selections for each channel without running out of unique content in its 14-day window. Verified deployed v23, no new cron jobs, unchanged urgent function source, no auth/payment/frontend modification. **Actual post publishing and Telegram display remain Task 4, not claimed verified yet.**
- [x] **4. Live verification accepted by founder.** The 3 December screenshot shows the newly generated Crypto Wallets & Stablecoins educational message delivered in Telegram at 10:05 PM Philippine time, matching the backend receipt (14:05:05 UTC, 9:05 AM US Eastern), message `https://t.me/cryptowalletsdaily/42`. This verifies the complete worker → queue → publisher → Telegram display path for a real post. Additionally, 90 recent published receipts had message URLs and matching queue status; no missing Telegram message IDs. The urgent cron remained independent and healthy, and 365-day local-calendar and 60-day content-rotation simulations passed. **Founder explicitly approved closing Task 4 and will report any issues noticed later.** This is a successful initial live acceptance, **not** a claim that every channel's complete twice-daily cycle was independently observed for multiple days.

**Image decision: CLOSED.** No photo or visual pipeline is needed. No confirmed Telegram News Feed image requirement; keep text-first publication. Reconsider only if compelling user value is identified, not for ranking speculation.

## Task 4 acceptance record

**3 December 2026:** The user supplied a real Telegram Desktop screenshot of `Crypto Wallets & Stablecoins`, showing the original educational post “Low network fees do not help if the exchange does not accept that token. Confirm both the asset and the chain.” It arrived at 10:05 PM Manila, corresponding to 9:05 AM US Eastern. A matching Supabase published-post record shows 2026-12-03 14:05:05 UTC, Telegram message 42, `https://t.me/cryptowalletsdaily/42`. The user explicitly accepted this as successful live verification.

Additional existing evidence: 90 publisher receipts in the preceding 7 days had Telegram URLs and matching published statuses, with average delay around 3 minutes; a separate urgent lane produced three urgent posts in the preceding 48 hours. Initial v25 run queued USA and Indonesian posts in correct local windows, with Indonesian copy actually in Indonesian. The longstanding three failed records were from November 21. No new frontend, auth or payments changes were made.

**Acceptance scope:** The actual post is verified from screenshot and database; every channel's two daily posts across a full calendar day were not personally observed. Continued operational anomalies are maintenance issues, not a reason to keep the accepted four-task upgrade open.

## Controlled hashtag experiment — deployed v26

The founder approved a **small, controlled, reversible publishing experiment** to assess Telegram hashtag discovery without making the feed look automated.

- **Treatment:** on approximately 50% of *new original educational or original meme* posts, append exactly **one relevant hashtag** on its own final line. Other originals remain untagged as the control.
- **Allocation:** deterministic local-day parity plus morning/evening slot and stable channel salt; alternates the tagged slot across local days so the experiment is not always tied to morning or evening. Actual sample sizes can vary with whether an original or a sourced post is selected. No special hashtags are added to source-backed news, urgent alerts, advertiser material, pinned directories or old posts.
- **Tags (channel specific):** General airdrops `#Airdrop`; news education `#CryptoNews`; TON `#TON`; tools `#CryptoTools`; wallets `#CryptoWallets` or `#Stablecoins` for relevant text; memes `#CryptoMemes`; India `#CryptoIndia`; Indonesian-language posts `#KriptoIndonesia`; Nigeria `#CryptoNigeria`; Kenya `#CryptoKenya`.
- **Safety:** existing prose is not rewritten; tags are appended only if final body fits Telegram's character limit and passes the normal style filter. Deduplication strips the experimental final hashtag before comparing the **underlying text** against 14 days of prior published posts, so a tagged repeat is not treated as a fresh lesson. Normal time-zone scheduling, cadence, pending queue checks, source selection, urgent code, publisher and payments are unchanged. No extra table, API integration, paid service or cron.
- **Measurement:** give the experiment about **28 days of real delivery** before considering permanent adoption; compare the latest measured `post_metrics.views`, `forwards`, `reactions` and `subscribers` for treatment versus control **within each channel and hook type**, accounting for time since publication. Use `published_posts.final_text` ending in a single hashtag as the treatment marker and join the latest post_metrics snapshot by `published_post_id`. Report sample sizes and median views, not just a mean distorted by outliers. A before/after follower count may be informative, but attribution to hashtags is not proven.
- **Interpretation:** a hashtag does not make copy original or guarantee Telegram News Feed ranking. Very small subscriber counts and changing news/events make observed differences exploratory. Discuss results with the founder, then keep or remove the single-tag treatment based on real outcome and feed quality. **Do not create a new engineering task simply for routine measurement.**

**Deployment:** `editorial-worker` **v26 ACTIVE** on 3 December 2026, code verified. The first user-confirmed Telegram delivery preceded v26 and therefore had **no experimental tag**; wait for normal future publishing to observe the treatment.

## Backend retention decision: keep essential operational records

Read-only audit on 3 December: `published_posts` contains 365 posts and uses approximately **352 KB** including indexes; `post_metrics` contains 344 rows using **136 KB**. The published text itself totals approximately 85 KB. These are not a costly archival dump. The editorial worker reads recent published timestamps to prevent too-frequent duplicates and target hungry channels; the publisher stores Telegram message IDs for correction and delivery evidence. Deleting `published_posts` would also cascade-delete `post_metrics`. Never relocate private user/payment records into a public GitHub repository.

**Decision:** no production deletion. Keep operational post receipts and metrics. Revisit **bounded retention** only if actual growth makes storage material, after preserving cadence, deduplication, source and advertiser delivery proof; use evidence, not a blanket delete.

## Founder discussions (not engineering tasks)

**These are strategic conversations and outcomes, not items in the engineering task count.** Discuss organic News Feed performance and measurement; if and when to resume paid channel promotion; commercial reach and subscriber quality; first real funded advertising sale; potential partner onboarding; and database retention only if storage actually becomes significant. These topics must **not** be presented as software implementation work unless the founder explicitly approves a concrete frontend/backend change. Paid acquisition remains paused.

## Operating handoff rule

V67 is the **live current plan**. The four-task editorial and cadence implementation is completed and accepted. Create V68 only when subsequent approved code work is completed; correct stale data and record concise evidence in each new version. Never overwrite past versions and never treat the newest file as an archive. Update `UIORI_MASTER_PLAN.md` to point to the new live version. Keep `UIORI_IDENTITY.md` stable unless product identity or permanent operating rules change. The README points to the plan index.

**Engineering status:** 4 of 4 completed, **0 remaining**. The original optional image decision was closed without code. The hashtag experiment is deployed and only its later performance evaluation remains a founder discussion.

**Next implementation task:** None. Observe the new schedule and hashtag experiment through normal production; discuss results and address actual bugs if they arise. No unrelated frontend or backend changes authorized.

**Editorial maintenance note:** The bank is finite. 32 lessons per channel support the current 14-day no-repeat window at two per day if no news is available, but editorial refresh will be needed over time. Never promise indefinitely new lessons with zero refresh; quality has priority over forcing a post when no genuinely new material is available.
