# UIORI Master Plan and Task Tracker

**As of:** 3 December 2026, Philippines time  
**Canonical live handoff:** This document replaces rolling `UIORI_Telegram_Business_Plan_Vxx.md` uploads. V61 (19 Nov 2026) and older plans remain historical references, not the current operating plan. **Update this same file after each verified completed task.**

Read `UIORI_IDENTITY.md` first. Keep this plan concise and current: remove superseded assumptions, record actual outcomes, and mark work complete only after verification.

## Current decision

**Improve normal Telegram editorial quality before doubling frequency.** Target **two useful normal posts per active owned channel per day**, roughly one every 12 hours, **not** a rigid four posts/day at six-hour intervals. Maintain the existing urgent lane completely independently. A source-backed original explanation or useful educational piece should add practical value, not padding.

Telegram introduced a text-first News Feed on 2 Dec 2026 with early Premium rollout. Its founder described original and educational content as a focus. **No verified ranking formula, mandatory image requirement or guaranteed organic benefit exists.** Track results instead of claiming an algorithm advantage.

**Paid acquisition is paused** while measuring the new discovery opportunity and learning from weak prior conversion. Do not spend the remaining Telega balance without a new founder decision. Continue normal production publishing.

## Verified production snapshot (3 Dec 2026)

- `omariwest/uiori` on `main`; Supabase `hnqrksegigrgtflswhzw` healthy.
- Marketplace frontend, advertiser account/campaign/billing/admin flow implemented; NOWPayments invoice/IPN handling deployed. No confirmed genuine funded advertiser transaction.
- **10 active owned channels** and **33 content source records / 61 source mappings**.
- **365 published posts** in backend; **91 posts in the last 7 days**. Ordinary channels mainly receive about 8 posts/week, with some additional urgent posts.
- Normal worker `editorial-worker` **v17**; normal cron every 2 hours. Its 22-hour coverage window currently yields approximately one normal post per channel/day.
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
- [x] Create one stable identity file and one living master tracker in the GitHub `md files` folder, with README discovery link.

## Current workstream: better posts, then 2/day

- [ ] **1. Editorial quality upgrade.** Inspect normal text generation and recent production posts. Replace generic filler such as "This is worth watching because..." and incorrectly classified opportunity templates with channel-specific factual context and practical explanation. Preserve sourcing, no hallucinated eligibility, localization, deduplication, style gate, safe evergreen fallback and urgent logic. Check existing posts as evidence; do not silently rewrite historic posts.
- [ ] **2. Original educational format.** Use the existing centralized worker and channel distinctions to create actual educational value: practical explanations, how-to checks, tradeoffs, short original lessons or relevant analysis. Prefer a useful source-based normal post plus a distinct educational post per channel when available. Do not manufacture current claims or repeat the same tip every day. Improve and rotate the existing fallback material rather than create a second editorial system.
- [ ] **3. Double normal cadence only after quality checks.** Adjust the existing worker's 22-hour covered window/scheduling safely to target approximately 12-hour intervals and 2 useful normal posts/channel/day. Preserve pending queue checks, deterministic fallback deduplication, channel-specific routing, staggering, fresh source rules and the separate urgent schedule. Avoid new workers, tables, bots or cron jobs without proven need.
- [ ] **4. Test end-to-end.** Verify generated normal and regional posts, at least one original educational post, queue behavior, no repeated fallbacks, no duplicate urgent stories, and no unintended changes to payments/auth. Observe live publishing carefully and inspect actual channel posts rather than trusting success counts alone.
- [ ] **5. Visual media decision.** Telegram Bot API supports `sendPhoto`, but the current publisher only uses `sendMessage`. Evaluate a genuinely useful source diagram or original visual on a small number of posts; no automatic stock photos, forced image quotas or new media pipeline merely for ranking speculation. Implement in the existing publisher only when editorial value and image rights justify it.

## Measurement and commercial workstream

- [ ] **6. News Feed baseline/measurement.** Retain dated pre-change per-channel organic publishing counts, available view snapshots and subscriber counts. Compare post views, forwards and subscriber changes over time after rollout; be honest that discovery-source attribution may not be exposed by Telegram. Do not claim that the News Feed caused a lift without evidence.
- [ ] **7. Resume small acquisition tests only if justified.** Candidate must pass channel mechanics, audience fit and price. Track placement spend, gained subscribers, 24/72-hour changes and 7-day retained subscribers. No equal budget split across 10 channels. No bots or fake subscribers.
- [ ] **8. Prove sellable reach.** Gather defensible reach metrics and realistic prices; do not display invented reach guarantees or sell empty inventory.
- [ ] **9. First genuine advertiser transaction.** Verify actual crypto funding, campaign moderation, scheduling, delivery evidence and fair refund handling.
- [ ] **10. Repeat advertiser demand, then external UIORI Partners.** Do not open a broad partner marketplace before owned inventory and paid use are proven.

## Operating update rule

After each completed task: mark its checkbox, replace stale version/count/status statements, capture only the implementation evidence needed to resume work, and keep the next action clear. Do **not** create a new numbered markdown handoff or paste the full tracker into chat. Preserve stable identity in the separate file, which is changed only for meaningful project-level evolution.

**Next implementation task:** editorial quality upgrade (Task 1). The cadence is not to be changed ahead of that quality pass.
