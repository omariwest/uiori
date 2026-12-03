# UIORI Telegram Business Plan — V62

**Updated:** 3 December 2026, Philippines time  
**Project:** UIORI  
**Canonical handoff status:** CURRENT, LIVE OPERATING PLAN  
**Supersedes:** V61 (19 November 2026)

Read `UIORI_IDENTITY.md` first. This is the current versioned plan, not a historical transcript. When a task is verified complete, produce V63 from this plan with real results, task ticks and the next work, and preserve V62 unchanged. Older plans V61, V38, and legacy task sheet V20 are historical context.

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
- [x] Establish stable identity and initial plan index in GitHub, preserving project context.
- [x] Restore historical markdown plans V20, V38 and V61; establish this numbered V62 as the current live tracker and preserve version history.

## Editorial voice and reader psychology: permanent quality rule

The live `editorial_settings.style_prompt` already instructs the bot to write like a sharp human Telegram editor, using audience-specific psychology and truthful hooks. It prohibits normal-word hyphens, em/en dashes, slash style wording, generic AI copy, fake urgency, repetitive templates, filler conclusions and forced emoji ladders. The worker currently **does not fetch/use that stored prompt**; its `passesStyle()` checks only a short subset. Templates are hardcoded, which explains generic published lines. **Do not mistake stored instructions for enforced behavior.**

Use human language, a concrete detail and a reason relevant to that channel's actual reader. Build honest curiosity, recognition, utility and risk reduction, without manipulative cliffhangers or fake promises. Avoid formulaic post openings and repeated concluding slogans. Regional content should be genuine localization, not an imported headline with a country tag. Do not claim Telegram rewards this style algorithmically; measure actual views and retention.

## Current workstream: better posts, then 2/day

- [ ] **1. Editorial quality upgrade.** Inspect normal text generation and recent production posts. Replace generic filler such as "This is worth watching because..." and incorrectly classified opportunity templates with channel-specific factual context and practical explanation. Make the stored human editorial psychology and style rules effective in the existing worker, not merely saved in a table; validate the generated text and actual published output. Preserve sourcing, no hallucinated eligibility, localization, deduplication, style gate, safe evergreen fallback and urgent logic. Check existing posts as evidence; do not silently rewrite historic posts.
- [ ] **2. Original educational format.** Use the existing centralized worker and channel distinctions to create actual educational value: practical explanations, how-to checks, tradeoffs, short original lessons or relevant analysis. Prefer a useful source-based normal post plus a distinct educational post per channel when available. Do not manufacture current claims or repeat the same tip every day. Improve and rotate the existing fallback material rather than create a second editorial system.
- [ ] **3. Double normal cadence only after quality checks.** Adjust the existing worker's 22-hour covered window/scheduling safely to target approximately 12-hour intervals and 2 useful normal posts/channel/day. Preserve pending queue checks, deterministic fallback deduplication, channel-specific routing, staggering, fresh source rules and the separate urgent schedule. Avoid new workers, tables, bots or cron jobs without proven need.
- [ ] **4. Test end-to-end.** Verify generated normal and regional posts, at least one original educational post, queue behavior, no repeated fallbacks, no duplicate urgent stories, and no unintended changes to payments/auth. Observe live publishing carefully and inspect actual channel posts rather than trusting success counts alone.
- [ ] **5. Visual media decision.** Telegram Bot API supports `sendPhoto`, but the current publisher only uses `sendMessage`. Evaluate a genuinely useful source diagram or original visual on a small number of posts; no automatic stock photos, forced image quotas or new media pipeline merely for ranking speculation. Implement in the existing publisher only when editorial value and image rights justify it.

## Backend retention decision: keep essential operational records

Read-only audit on 3 December: `published_posts` contains 365 posts and uses approximately **352 KB** including indexes; `post_metrics` contains 344 rows using **136 KB**. The published text itself totals approximately 85 KB. These are not a costly archival dump. The editorial worker reads recent published timestamps to prevent too-frequent duplicates and target hungry channels; the publisher stores Telegram message IDs for correction and delivery evidence. Deleting `published_posts` would also cascade-delete `post_metrics`. Never relocate private user/payment records into a public GitHub repository.

**Decision:** no production deletion. Keep operational post receipts and metrics. Revisit **bounded retention** only if actual growth makes storage material, after preserving cadence, deduplication, source and advertiser delivery proof; use evidence, not a blanket delete.

## Measurement and commercial workstream

- [ ] **6. News Feed baseline/measurement.** Retain dated pre-change per-channel organic publishing counts, available view snapshots and subscriber counts. Compare post views, forwards and subscriber changes over time after rollout; be honest that discovery-source attribution may not be exposed by Telegram. Do not claim that the News Feed caused a lift without evidence.
- [ ] **7. Resume small acquisition tests only if justified.** Candidate must pass channel mechanics, audience fit and price. Track placement spend, gained subscribers, 24/72-hour changes and 7-day retained subscribers. No equal budget split across 10 channels. No bots or fake subscribers.
- [ ] **8. Prove sellable reach.** Gather defensible reach metrics and realistic prices; do not display invented reach guarantees or sell empty inventory.
- [ ] **9. First genuine advertiser transaction.** Verify actual crypto funding, campaign moderation, scheduling, delivery evidence and fair refund handling.
- [ ] **10. Repeat advertiser demand, then external UIORI Partners.** Do not open a broad partner marketplace before owned inventory and paid use are proven.
- [ ] **11. Reassess storage retention when justified by measured growth.** Preserve the minimum operational publishing and measurement history; no premature cleanup or public export of sensitive records.

## Operating handoff rule

V62 is the **live current plan** until work produces V63. Create a new numbered plan by copying the previous one, check off verified tasks, correct stale data and record concise evidence. Never overwrite past versions and never treat the newest file as an archive. Update `UIORI_MASTER_PLAN.md` to point to the new live version. Keep `UIORI_IDENTITY.md` stable unless product identity or permanent operating rules change. The README points to the plan index.

**Next implementation task:** Editorial quality upgrade, including enforcing human voice and audience psychology at source. The normal 22-hour cadence and independent urgent lane remain unchanged until editorial QA is complete.
