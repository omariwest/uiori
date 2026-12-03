# UIORI Telegram Business Plan — V63

**Updated:** 3 December 2026, Philippines time  
**Project:** UIORI  
**Canonical handoff status:** CURRENT, LIVE OPERATING PLAN  
**Supersedes:** V62 (3 December 2026)

Read `UIORI_IDENTITY.md` first. This is the current versioned plan, not a historical transcript. When the next engineering task is verified complete, produce V64 from this plan with real results, task ticks and the next work, and preserve V63 unchanged. Older plans V61, V38, and legacy task sheet V20 are historical context.

## Current decision

**Improve normal Telegram editorial quality before doubling frequency.** Target **two useful normal posts per active owned channel per day**, roughly one every 12 hours, **not** a rigid four posts/day at six-hour intervals. Maintain the existing urgent lane completely independently. A source-backed original explanation or useful educational piece should add practical value, not padding.

Telegram introduced a text-first News Feed on 2 Dec 2026 with early Premium rollout. Its founder described original and educational content as a focus. **No verified ranking formula, mandatory image requirement or guaranteed organic benefit exists.** Track results instead of claiming an algorithm advantage.

**Paid acquisition is paused** while measuring the new discovery opportunity and learning from weak prior conversion. Do not spend the remaining Telega balance without a new founder decision. Continue normal production publishing.

## Verified production snapshot (3 Dec 2026)

- `omariwest/uiori` on `main`; Supabase `hnqrksegigrgtflswhzw` healthy.
- Marketplace frontend, advertiser account/campaign/billing/admin flow implemented; NOWPayments invoice/IPN handling deployed. No confirmed genuine funded advertiser transaction.
- **10 active owned channels** and **33 content source records / 61 source mappings**.
- **365 published posts** in backend; **91 posts in the last 7 days**. Ordinary channels mainly receive about 8 posts/week, with some additional urgent posts.
- Normal worker `editorial-worker` **v18**; normal cron every 2 hours. Its 22-hour coverage window currently yields approximately one normal post per channel/day.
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

The live `editorial_settings.style_prompt` already instructs the bot to write like a sharp human Telegram editor, using audience-specific psychology and truthful hooks. It prohibits normal-word hyphens, em/en dashes, slash style wording, generic AI copy, fake urgency, repetitive templates, filler conclusions and forced emoji ladders. The worker currently **does not consume that stored prompt as a generative AI instruction**: it is a deterministic editorial system, not an LLM. Its enforceable rules reside in `cleanProse()`, the post renderer and `passesStyle()`. V18 removed the generic conclusion and unsupported reward fields, and strengthened the style filter; this is a factual improvement, not proof that all output now sounds human. True additional educational depth is Task 2. Never mistake a saved style prompt for a running LLM.

Use human language, a concrete detail and a reason relevant to that channel's actual reader. Build honest curiosity, recognition, utility and risk reduction, without manipulative cliffhangers or fake promises. Avoid formulaic post openings and repeated concluding slogans. Regional content should be genuine localization, not an imported headline with a country tag. Do not claim Telegram rewards this style algorithmically; measure actual views and retention.

## Active engineering workstream (4 tasks total, 1 complete)

- [x] **1. Remove robotic filler and unsupported opportunity labels.** Deployed `editorial-worker` v18. Replaced the generic normal-post angle and opportunity boilerplate with factual headline and non-identical source description, source attribution and URL. Expanded the existing style validator. Verified deployed source; no cadence or urgent changes. **Pending real-post QA remains in Task 4**; no claim of live post quality improvement until observed.
- [ ] **2. Original educational format.** Use the existing centralized worker and channel distinctions to create actual educational value: practical explanations, how-to checks, tradeoffs, short original lessons or relevant analysis. Prefer a useful source-based normal post plus a distinct educational post per channel when available. Do not manufacture current claims or repeat the same tip every day. Improve and rotate the existing fallback material rather than create a second editorial system.
- [ ] **3. Double normal cadence only after quality checks.** Adjust the existing worker's 22-hour covered window/scheduling safely to target approximately 12-hour intervals and 2 useful normal posts/channel/day. Preserve pending queue checks, deterministic fallback deduplication, channel-specific routing, staggering, fresh source rules and the separate urgent schedule. Avoid new workers, tables, bots or cron jobs without proven need.
- [ ] **4. Test end-to-end.** Verify generated normal and regional posts, at least one original educational post, queue behavior, no repeated fallbacks, no duplicate urgent stories, and no unintended changes to payments/auth. Observe live publishing carefully and inspect actual channel posts rather than trusting success counts alone.
**Image decision: CLOSED.** No photo or visual pipeline is needed. No confirmed Telegram News Feed image requirement; keep text-first publication. Reconsider only if compelling user value is identified, not for ranking speculation.

## Backend retention decision: keep essential operational records

Read-only audit on 3 December: `published_posts` contains 365 posts and uses approximately **352 KB** including indexes; `post_metrics` contains 344 rows using **136 KB**. The published text itself totals approximately 85 KB. These are not a costly archival dump. The editorial worker reads recent published timestamps to prevent too-frequent duplicates and target hungry channels; the publisher stores Telegram message IDs for correction and delivery evidence. Deleting `published_posts` would also cascade-delete `post_metrics`. Never relocate private user/payment records into a public GitHub repository.

**Decision:** no production deletion. Keep operational post receipts and metrics. Revisit **bounded retention** only if actual growth makes storage material, after preserving cadence, deduplication, source and advertiser delivery proof; use evidence, not a blanket delete.

## Founder discussions (not engineering tasks)

**These are strategic conversations and outcomes, not items in the engineering task count.** Discuss organic News Feed performance and measurement; if and when to resume paid channel promotion; commercial reach and subscriber quality; first real funded advertising sale; potential partner onboarding; and database retention only if storage actually becomes significant. These topics must **not** be presented as software implementation work unless the founder explicitly approves a concrete frontend/backend change. Paid acquisition remains paused.

## Operating handoff rule

V63 is the **live current plan** until work produces V64. Create a new numbered plan by copying the previous one, check off verified tasks, correct stale data and record concise evidence. Never overwrite past versions and never treat the newest file as an archive. Update `UIORI_MASTER_PLAN.md` to point to the new live version. Keep `UIORI_IDENTITY.md` stable unless product identity or permanent operating rules change. The README points to the plan index.

**Engineering status:** 1 of 4 done, **3 remaining**. The original five proposed engineering tasks included the optional image decision, now closed without code.

**Next implementation task:** Task 2 — genuinely original, practical educational content for each specific channel using the existing worker. Do not increase cadence until quality testing. Existing urgent alerts remain independent.
