# UIORI Telegram Business Plan — V66

**Updated:** 3 December 2026, Philippines time  
**Project:** UIORI  
**Canonical handoff status:** CURRENT, LIVE OPERATING PLAN  
**Supersedes:** V65 (3 December 2026)

Read `UIORI_IDENTITY.md` first. This is the current versioned plan, not a historical transcript. When the next engineering task is verified complete, produce V67 from this plan with real results, task ticks and the next work, and preserve V66 unchanged. Older plans V61, V38, and legacy task sheet V20 are historical context.

## Current decision

**Normal cadence upgraded after editorial quality work.** Target **two useful normal posts per active owned channel per day**, twelve hours apart in predefined windows, **not** four posts per day at six-hour intervals. Maintain the existing urgent lane completely independently. A source-backed original explanation or useful educational piece should add practical value, not padding.

Telegram introduced a text-first News Feed on 2 Dec 2026 with early Premium rollout. Its founder described original and educational content as a focus. **No verified ranking formula, mandatory image requirement or guaranteed organic benefit exists.** Track results instead of claiming an algorithm advantage.

**Paid acquisition is paused** while measuring the new discovery opportunity and learning from weak prior conversion. Do not spend the remaining Telega balance without a new founder decision. Continue normal production publishing.

## Verified production snapshot (3 Dec 2026)

- `omariwest/uiori` on `main`; Supabase `hnqrksegigrgtflswhzw` healthy.
- Marketplace frontend, advertiser account/campaign/billing/admin flow implemented; NOWPayments invoice/IPN handling deployed. No confirmed genuine funded advertiser transaction.
- **10 active owned channels** and **33 content source records / 61 source mappings**.
- **365 published posts** in backend; **91 posts in the last 7 days**. Ordinary channels mainly receive about 8 posts/week, with some additional urgent posts.
- Normal worker `editorial-worker` **v25**, normal cron remains every 2 hours. **Audience-local scheduling** now controls the two daily windows and maximum two normal posts per channel local calendar day, with 11-hour minimum spacing. Kenya uses Africa/Nairobi, Nigeria Africa/Lagos, Indonesia Asia/Jakarta and India Asia/Kolkata, targeting 9 AM and 9 PM in those locations (India typically 9:30 AM and 9:30 PM with two-hour cron). General channels use America/New_York, including daylight saving, with staggered slots near 7–10 AM and 7–10 PM US Eastern. This replaces the UTC-day quota and previous hardcoded UTC hours.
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

## Active engineering workstream (4 tasks total, 3 complete)

- [x] **1. Remove robotic filler and unsupported opportunity labels.** Deployed `editorial-worker` v18. Replaced the generic normal-post angle and opportunity boilerplate with factual headline and non-identical source description, source attribution and URL. Expanded the existing style validator. Verified deployed source; no cadence or urgent changes. **Pending real-post QA remains in Task 4**; no claim of live post quality improvement until observed.
- [x] **2. Original educational content.** Deployed `editorial-worker` **v20**. Replaced repetitive five-post evergreen fallbacks with **16 individually written practical lessons for each of nine non-meme channels** (144 total), in the correct channel language and audience context. Kept seven existing memes and added nine original practical humor posts (16 total). The worker checks actual published text from the last **14 days** to avoid quick recycling, and prefers original educational content after sourced posts, while looking for a sourced item after education and using education when no source is available. No new database tables, external AI service, frontend styles, image flow, cron or extra bot. The urgent publishing path and normal 22-hour window remain unchanged. Verified deployed function code, bank uniqueness/style, and simulated 60 consecutive calendar days per channel without a repeated selection inside the 14-day guard. **Real post delivery and channel display remain to be verified under Task 4.**
- [x] **3. Double normal cadence with protected slots.** Deployed `editorial-worker` **v23**. Normal posting now uses two daily UTC windows per channel, exactly 12 hours apart, with an 11-hour minimum separation, max two normal posts per UTC calendar day, and a pending/publishing guard. Urgent, sponsored, directory and historical seed messages do not consume normal quota. Worker still runs every 2 hours, and publisher and urgent jobs retain their previous schedules. Regional channels receive approximately 9 AM and 9 PM local postings: India 9:30 AM/9:30 PM, Indonesia, Nigeria and Kenya 9 AM/9 PM. The busiest normal worker invocation has 3 eligible channels, under the configured limit of 5. Expanded the curated library from 16 to **32 unique lessons for each of 9 channels (288 total)** and memes from 16 to **32**, supporting the existing 14-day duplicate safeguard at the new frequency. A 60-day deterministic selection simulation produced 120 selections for each channel without running out of unique content in its 14-day window. Verified deployed v23, no new cron jobs, unchanged urgent function source, no auth/payment/frontend modification. **Actual post publishing and Telegram display remain Task 4, not claimed verified yet.**
- [ ] **4. Test end-to-end.** Verify generated normal and regional posts, at least one original educational post, queue behavior, no repeated fallbacks, no duplicate urgent stories, and no unintended changes to payments/auth. Observe live publishing carefully and inspect actual channel posts rather than trusting success counts alone.

**Image decision: CLOSED.** No photo or visual pipeline is needed. No confirmed Telegram News Feed image requirement; keep text-first publication. Reconsider only if compelling user value is identified, not for ranking speculation.

## Task 4 live QA evidence (ongoing)

**3 December 2026, approximately 13:58 UTC:**

- [x] Confirmed deployed editorial-worker v25 ACTIVE, using Africa/Nairobi, Africa/Lagos, Asia/Jakarta, Asia/Kolkata and America/New_York. The schedule and two-post quota use audience-local dates, not Philippine or UTC days. America/New_York follows daylight saving automatically.
- [x] Full-year local-time simulation: no normal worker run exceeded its five-post limit; no local calendar day exceeded the two-normal-post cap. Publishing windows stagger general US channels within reasonable 7–10 AM and 7–10 PM ET ranges. Regional channels target 9 AM and 9 PM local.
- [x] Cron audit, preceding 24 hours: normal worker 12 successful runs, urgent monitor 288 successful runs, Telegram publisher 288 successful runs. No extra cron jobs added; urgent code and schedules unchanged.
- [x] Telegram delivery receipts: all 90 posts from the last seven days have message IDs/URLs and matching published queue states. Average schedule-to-publication delay approximately 3 minutes, maximum 5.1 minutes.
- [x] Recent urgent receipts: 3 successful urgent posts in 48 hours, latest 3 December 10:15 UTC. Three historical queue failures date from 21 November.
- [x] Historical evergreen posts sometimes repeated within 14 days, and seven older recent posts retained generic robot-like phrases. These were published before the new content system, not proof of a current regression.
- [x] **First real v25 scheduler run verified at 14:00 UTC (3 Dec):** queued three original educational messages for US Crypto Wallets at 09:00 New York local, US Crypto Airdrops at 09:15 New York local, and Airdrop Indonesia at 21:30 Jakarta local. The Indonesian message is written in Indonesian. These are queued records, **not yet Telegram delivery receipts**.
- [ ] **Post-upgrade delivery QA still required:** check Telegram accepted message IDs and queue transition from pending to published for those messages, then confirm subsequent morning/evening pairs, spacing, deduplication and source/local-language quality over an actual local calendar day. Do not claim delivery solely from queue creation.
- [ ] Public Telegram message URLs were not independently renderable in the available web viewer. Database receipts verify Bot API success, not visual on-screen presentation.

**Decision:** Task 4 stays open. No forced or out-of-hours publishing tests, no alterations to frontend, auth, payments, other project repositories or the urgent news lane.

## Backend retention decision: keep essential operational records

Read-only audit on 3 December: `published_posts` contains 365 posts and uses approximately **352 KB** including indexes; `post_metrics` contains 344 rows using **136 KB**. The published text itself totals approximately 85 KB. These are not a costly archival dump. The editorial worker reads recent published timestamps to prevent too-frequent duplicates and target hungry channels; the publisher stores Telegram message IDs for correction and delivery evidence. Deleting `published_posts` would also cascade-delete `post_metrics`. Never relocate private user/payment records into a public GitHub repository.

**Decision:** no production deletion. Keep operational post receipts and metrics. Revisit **bounded retention** only if actual growth makes storage material, after preserving cadence, deduplication, source and advertiser delivery proof; use evidence, not a blanket delete.

## Founder discussions (not engineering tasks)

**These are strategic conversations and outcomes, not items in the engineering task count.** Discuss organic News Feed performance and measurement; if and when to resume paid channel promotion; commercial reach and subscriber quality; first real funded advertising sale; potential partner onboarding; and database retention only if storage actually becomes significant. These topics must **not** be presented as software implementation work unless the founder explicitly approves a concrete frontend/backend change. Paid acquisition remains paused.

## Operating handoff rule

V66 is the **live current plan** until work produces V67. Create a new numbered plan by copying the previous one, check off verified tasks, correct stale data and record concise evidence. Never overwrite past versions and never treat the newest file as an archive. Update `UIORI_MASTER_PLAN.md` to point to the new live version. Keep `UIORI_IDENTITY.md` stable unless product identity or permanent operating rules change. The README points to the plan index.

**Engineering status:** 3 of 4 done, **1 remaining**. The original five proposed engineering tasks included the optional image decision, now closed without code.

**Next implementation task:** Task 4 — complete live end-to-end verification with actual new v25 post receipts, local-date post pairs and spacing, original educational content, natural Indonesian writing, real source accuracy, no 14-day duplicates and independent urgent publishing. The existing publisher logs successful Telegram Bot API responses, but the web viewer cannot independently render the public channel posts. Do not mark this task complete from simulations or older messages.

**Editorial maintenance note:** The bank is finite. 32 lessons per channel support the current 14-day no-repeat window at two per day if no news is available, but editorial refresh will be needed over time. Never promise indefinitely new lessons with zero refresh; quality has priority over forcing a post when no genuinely new material is available.
