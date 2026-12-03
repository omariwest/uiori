# UIORI Telegram Business Plan — V61

**Updated:** 19 November 2026  
**Project:** UIORI  
**Canonical handoff status:** Current  
**Supersedes:** V60  
**Archive only:** V60 and earlier

---

## 1. Purpose

This is the compact operating memory for future UIORI chats.

Keep only information needed to continue safely:

- what UIORI is;
- founder working rules;
- current production architecture;
- Telegram network state;
- editorial rules;
- what is finished;
- what is next.

Do not turn this file into a historical transcript.

The newest UIORI Telegram Business Plan file is always the **live canonical operating handoff**, not an archive file.

Only superseded older versions are archives.

Do not treat the latest version as historical reference material. It must describe the project as it exists now and what happens next.

---

## 2. Founder working rules

Act as UIORI's senior SaaS engineer, product thinker, compliance aware founder and practical mentor.

Core rules:

- Think before acting.
- Prioritize outcome over completeness.
- Keep answers concise and non repetitive.
- Push back on unnecessary, risky or premature work.
- Prefer the smallest clean fix that solves the root problem.
- Edit existing source blocks instead of adding override patches.
- Do not append replacement code to file bottoms.
- HTML stays in HTML.
- CSS stays in CSS.
- JavaScript stays in JS.
- No inline CSS or inline JS.
- No `!important`.
- Do not hide obsolete UI with CSS when it should be removed from HTML.
- Reuse existing UIORI patterns before inventing new ones.
- Preserve polished responsive behavior.
- Render and check affected frontend work before committing.
- Do not expose internal notes, AI traces or planning language publicly.
- Do not reopen settled issues without new evidence.

Craftsmanship rule:

> **Old UIORI first. Reuse before redesign.**

Permanent old site reference branch:

> `pre-marketplace-cutover-2026-11-16`

Use it for patterns and components only.

---

## 3. Permanent editorial writing rule

Normal bot written Telegram prose must not use:

- hyphens between ordinary words;
- em dashes;
- en dashes;
- slash style phrasing between ordinary words.

Use instead:

- commas;
- periods;
- colons;
- parentheses;
- the word `and`;
- line breaks.

Exceptions are allowed only when the character genuinely belongs to:

- a URL;
- a Telegram username;
- an official product name;
- a technical value;
- an unavoidable factual identifier.

Reader facing content must not sound like generic AI copy.

Reject:

- generic AI phrasing;
- filler conclusions;
- forced emoji ladders;
- fake urgency;
- repetitive templates;
- deceptive clickbait;
- robotic summary repetition;
- invented facts.

Unknown stays:

> **Unknown**

The central rule remains stored in `editorial_settings.style_prompt`.

---

## 4. UIORI identity

UIORI is an:

> **independent Telegram advertising marketplace**

Telegram is infrastructure and distribution.

UIORI is the commercial layer.

Primary customer:

> **Advertisers**

Initial wedge:

- crypto;
- Web3;
- Telegram Mini Apps;
- wallets;
- payment products;
- crypto and AI tools;
- emerging market Telegram audiences;
- India;
- Indonesia;
- Nigeria;
- Kenya.

Long term path:

> owned channels → real advertiser demand → partner channels → marketplace commission

UIORI is not:

- a reward site;
- a bandwidth sharing business;
- a Mellowtel product;
- a token project;
- a generic crypto marketing agency.

Do not reopen the retired reward or Mellowtel model.

---

## 5. Product positioning

Core promise:

> **Advertise on Telegram channels people actually read.**

Correct product feeling:

> **clean marketplace + financial control + Telegram native speed**

The marketplace must answer:

- Is the reach real?
- What am I buying?
- What does it cost?
- When will it run?
- What happens if delivery fails?
- What proof do I receive?

Do not use fake scarcity, fake social proof or inflated reach claims.

---

## 6. Current production state

Repository:

> `omariwest/uiori`

Production branch:

> `main`

Supabase project:

> `UIORI`

Project reference:

> `hnqrksegigrgtflswhzw`

Hosting:

> GitHub Pages / `uiori.com`

Marketplace migration:

> **CLOSED**

The website currently supports:

- public marketplace;
- advertiser authentication;
- campaign flow;
- Saved;
- Billing;
- payment infrastructure;
- admin marketplace operations;
- legal and support pages;
- Telegram channel inventory.

UIORI Partners remains a later growth phase.

---

## 7. Payments

Provider:

> NOWPayments

Current state:

> **IMPLEMENTED**

The first genuine advertiser transaction remains the natural live payment proof.

Existing implementation includes:

- server side invoice creation;
- payment records;
- signed IPN handling;
- campaign and payment state mapping.

Accounting rule:

> **Approved is not Funded.**

Never mark an unconfirmed payment as funded.

---

## 8. Active Telegram network

There are **10 active public UIORI owned channels**:

1. **Crypto Airdrops & Apps**  
   `@CryptoAirdropsApps`

2. **Crypto News & Alerts**  
   `@CryptoNewsAlertsHQ`

3. **TON Mini Apps & Bots**  
   `@TONMiniAppsDaily`

4. **Crypto Tools & AI**  
   `@CryptoToolsAI`

5. **Crypto Memes & News**  
   `@CryptoMemeWire`

6. **Crypto Wallets & Stablecoins**  
   `@CryptoWalletsDaily`

7. **Crypto India | Airdrops & Apps**  
   `@indiaairdropsapps`

8. **Airdrop Indonesia | Crypto Apps**  
   `@airdropsindonesiaapp`

9. **Nigeria Crypto | News & Airdrops**  
   `@nigeriacryptoairdrops`

10. **Kenya Crypto | Airdrops & Apps**  
    `@kenyacryptoairdrops`

All ten use:

> **one central editorial backend + one Telegram publishing bot**

Do not create one bot per channel.

---

## 9. Reader branding rule

UIORI is advertiser facing.

Normal reader editorial should not repeatedly mention UIORI.

Reader cross promotion should use neutral wording such as:

> **More channels to explore**

Do not make the channels feel like corporate marketplace feeds.

---

## 10. Editorial architecture

Existing tables remain the source of truth:

- `channels`
- `content_sources`
- `channel_content_sources`
- `content_items`
- `content_variants`
- `publishing_queue`
- `published_posts`
- `post_metrics`
- `editorial_settings`

Do not create duplicate channel, content or queue systems.

`channel_content_sources` maps source priority independently for each channel.

All internal editorial tables remain server controlled.

---

## 11. Automatic editorial system

The former 14 day human approval rule remains retired.

Regular organic editorial content runs automatically.

Normal production flow:

> **channel needs content → source 1 → source 2 → source 3 → continue through mapped sources → verify relevance → deduplicate → write → style gate → queue → scheduled publish → Telegram → measurement**

If all mapped sources fail:

> **use a channel specific original evergreen fallback**

This prevents dead channels without inventing breaking news.

A separate urgent lane now runs inside the same editorial worker:

> **urgent source scan → high impact test → freshness test → route to relevant channels → publish immediately**

Urgent posts bypass normal spacing and do not consume the channel's normal daily post.

The founder does not need to:

- open a browser;
- keep a computer running;
- approve ordinary organic posts;
- press publish manually.

---

## 12. Why V58 changed the source strategy

The V57 source system was too restrictive.

It used only a small Tier A source pool and could leave channels silent for multiple days.

That is not acceptable for the launch phase.

A channel with almost no subscribers still needs to look alive and useful when future readers or advertisers inspect it.

V58 therefore changes the operating priority to:

> **daily useful activity first, source quality still protected**

This does not mean low quality posting.

It means the worker searches deeper instead of giving up too early.

---

## 13. Source levels

Automatic editorial now accepts:

### Primary sources

Official companies, regulators, exchanges, wallets and product blogs.

### Trusted secondary sources

Established crypto publications and relevant specialist publications.

Current automatic system does not require every post to be exclusive or primary source material.

The source label changes accordingly:

Primary:

> **Official source:**

Secondary:

> **Source:**

---

## 14. Channel source matrix

Every active channel now has at least **5 mapped source options**.

### Crypto Airdrops & Apps

1. Binance Official Announcements
2. OKX Announcements
3. KuCoin Announcements
4. Bybit Announcements
5. Trust Wallet Blog
6. Cointelegraph
7. Decrypt News

### Crypto News & Alerts

1. CoinDesk
2. Cointelegraph
3. Decrypt News
4. The Block Latest
5. Coinbase Official Blog
6. Binance Official Announcements

### TON Mini Apps & Bots

1. Telegram Official Blog
2. Telegram Official FAQ
3. CoinDesk
4. Cointelegraph
5. Decrypt News
6. The Block Latest

### Crypto Tools & AI

1. Alchemy Blog
2. Circle Blog
3. Coinbase Official Blog
4. CoinDesk
5. Cointelegraph
6. Decrypt News

### Crypto Memes & News

1. UIORI Editorial
2. CoinDesk
3. Cointelegraph
4. Decrypt News
5. The Block Latest

### Crypto Wallets & Stablecoins

1. Tether Official News
2. Circle Blog
3. Trust Wallet Blog
4. Ledger Blog
5. MetaMask News
6. Coinbase Official Blog

### Crypto India | Airdrops & Apps

1. Government of India PIB and FIU IND
2. CoinDCX Crypto News
3. WazirX Blog
4. CoinDesk
5. Cointelegraph
6. Decrypt News

### Airdrop Indonesia | Crypto Apps

1. Indonesia OJK
2. Indodax Academy
3. Coinvestasi News
4. CoinDesk
5. Cointelegraph
6. Decrypt News

### Nigeria Crypto | News & Airdrops

1. Central Bank of Nigeria
2. SEC Nigeria
3. Nairametrics Crypto
4. CoinDesk
5. Cointelegraph
6. Decrypt News

### Kenya Crypto | Airdrops & Apps

1. Central Bank of Kenya
2. CMA Kenya
3. TechCabal
4. Binance Official Announcements
5. CoinDesk
6. Cointelegraph
7. Decrypt News

Verified mapping total:

> **61 active channel to source mappings**

Active source records:

> **33**

Urgent monitored sources:

> **12**

---

## 15. Source fallback logic

For a hungry channel:

1. try priority 1;
2. if nothing valid, try priority 2;
3. continue through priority 5;
4. if still empty, continue to priority 6 and 7 when mapped;
5. if every source fails, use the internal evergreen fallback.

The worker does not stop merely because the first source has nothing new.

Priority 1 to 5 may use relevant material up to approximately 30 days old during seed building.

Lower priority fallback sources may use relevant material up to approximately 120 days old.

Canonical URL deduplication prevents the same article from being repeatedly published.

A verified content item may be reused across multiple channels when the story genuinely fits both audiences.

---

## 16. Regional route safety

Regional channels require two things at the same time:

> **country relevance + crypto relevance**

A general Kenya, Nigeria, India or Indonesia business story is not enough.

This rule was added after V58 QA caught an unrelated Kenya delivery company article before publication.

That row was deleted.

---

## 17. Original editorial fallback

Original fallback posts are allowed because daily activity is a business requirement.

Fallback posts must be:

- timeless;
- useful;
- channel specific;
- non deceptive;
- free of fake current claims;
- clearly different from breaking news.

Examples include:

- wallet checks;
- campaign eligibility checks;
- Mini App permission habits;
- tool evaluation habits;
- local crypto app checks;
- practical safety questions.

Internal fallbacks use deterministic daily keys so overlapping workers cannot create the same daily fallback twice.

---

## 18. Crypto Memes & News

Memes do not wait for a primary source.

The channel has its own original editorial pool.

The daily meme rotation uses:

- recognizable crypto behavior;
- short punchlines;
- questions;
- reaction prompts;
- community participation.

No competitor meme copying.

No fake news disguised as humor.

No serious security loss used as forced comedy.

The current model uses text interaction and Telegram reactions rather than building a separate poll system.

---

## 19. Cadence target

New network target:

> **60 to 80 useful posts per week**

Default operating rhythm:

> **approximately one useful post per channel per day**

Ten channels at one post per day produces:

> **70 posts per week**

That sits naturally inside the approved target.

The system uses a **22 hour activity window** rather than a strict midnight reset.

A channel with a recent published or pending post is considered covered.

A stale channel becomes hungry and enters the source search.

---

## 20. Worker cadence

`editorial-worker`

Current production version:

> **15**

Normal cron:

> `0 */2 * * *`

Meaning:

> every 2 hours

Normal run limit:

> **5 hungry channels per run**

Urgent cron:

> `*/5 * * * *`

Meaning:

> every 5 minutes

Both paths use the same editorial worker.

Source fetches use timeouts and limited candidate pages.

The normal worker continues on the next scheduled run if channels remain hungry.

The urgent path is independent from the normal daily cadence.

---

## 21A. Urgent news lane

The urgent lane is now:

> **LIVE**

Its job is to prevent UIORI channels from looking late during genuinely important events.

Examples include:

- sharp Bitcoin or Ethereum moves;
- exchange or wallet outages;
- hacks, exploits or major recovery actions;
- emergency withdrawal suspensions;
- major ETF approvals or rejections;
- important regulatory decisions;
- major stablecoin incidents;
- significant Telegram or TON incidents;
- major macro or AI events only when the source also shows real crypto impact.

A macro story such as Nvidia does not become a crypto alert merely because Nvidia moved.

The source must show an actual crypto or market connection.

Primary urgent destination:

> **Crypto News & Alerts**

Then route only to affected vertical channels, for example:

- Wallets & Stablecoins for wallet, stablecoin or payment events;
- TON Mini Apps & Bots for Telegram or TON events;
- Crypto Tools & AI for AI or Nvidia events with real crypto relevance;
- Crypto Airdrops & Apps for genuinely urgent opportunity or campaign changes;
- regional channels when the event is both country relevant and crypto relevant.

Crypto Memes & News is not used as a duplicate breaking news feed.

It can react later through its normal editorial personality.

Urgent posts use a simple visible label:

> **URGENT**

They are published immediately through the existing Telegram publisher.

They do not wait for the 15 minute normal spacing.

They do not replace the normal daily post.


---

## 21. Publisher cadence

`telegram-publisher`

Current production version:

> **11**

Cron:

> `*/5 * * * *`

Meaning:

> every 5 minutes

Publisher behavior:

- reads due pending rows;
- requires verified content;
- requires approved variants;
- requires active UIORI owned channels;
- claims the queue row before publishing;
- calls Telegram;
- stores Telegram message ID;
- stores the public post URL;
- marks the queue row published;
- records subscriber count snapshots;
- can securely correct an already published message when needed.

Both cron jobs are active.

---

## 21B. Urgent freshness and source rules

Urgent classification is stricter than normal seed publishing.

Normal seed publishing may use useful older material.

Urgent publishing may not.

The system now stores:

> `source_published_at`

Urgent items must have a real source publication time and must be very recent.

The database insertion time is never accepted as proof that an article is new.

This prevents an old hack, crash or regulatory story from being relabeled as urgent simply because UIORI discovered it today.

Urgent monitoring currently includes a small high signal group of primary and trusted secondary sources, including:

- CoinDesk;
- Cointelegraph;
- Decrypt;
- The Block;
- Binance;
- Coinbase;
- Tether;
- Telegram;
- Reuters Markets;
- Reuters Technology;
- KuCoin News;
- Circle.

The urgent source pool is intentionally smaller than the normal 33 source pool.

Speed matters, but false urgency is worse than silence.


---

## 22. Daily spacing

The worker does not dump ten posts at the same minute.

When several stale channels need content, posts are staggered.

Current launch spacing:

> **approximately 15 minutes between queued channel posts**

This keeps the network active without looking mechanically batch posted.

---

## 23. V58 live rollout

V58 immediately seeded the stale network.

The first new V58 post is already live:

Channel:

> **Crypto Airdrops & Apps**

Telegram:

> `https://t.me/cryptoairdropsapps/5`

Source:

> OKX official announcement

The remaining eight stale channels were queued one by one at 15 minute intervals.

Crypto Wallets & Stablecoins was not forced because it already had recent automatic posts.

Current verified state after the V59 urgent rollout:

- published posts: **32**
- pending posts: **0**
- failed posts: **0**
- metric snapshots: **11**
- duplicate urgent variants: **0**

---

## 24. Live QA completed during V58

The rollout caught and fixed several real issues before they could become production habits.

### Global two post bottleneck

V57 effectively limited the network too aggressively.

Fixed:

> worker operates by hungry channel, not by a tiny global source result count.

### Source scarcity

Fixed:

> every channel now has 5 to 7 mapped sources.

### Primary source only restriction

Fixed:

> trusted secondary sources are now allowed.

### Dead channel risk

Fixed:

> evergreen fallback exists after all mapped sources fail.

### Meme dependency

Fixed:

> memes have original source free daily editorial.

### Regional false positive

A Kenya business article unrelated to crypto passed the first regional matcher.

Fixed:

> regional routing now requires country relevance and crypto relevance.

### Concurrent duplicate fallback rows

Overlapping QA calls created duplicate TON, Indonesia and Nigeria fallback rows while the publisher was paused.

Fixed:

- duplicates deleted;
- deterministic daily canonical keys added;
- one clean row retained per channel.

### Scraped source titles and HTML entities

Fixed:

- site suffixes are stripped;
- common HTML entities are decoded;
- current queued text was manually cleaned before release.


### Urgent lane live proof

The urgent lane was tested against live current sources.

It detected and immediately published a high impact Binance recovery story to:

> **Crypto News & Alerts**

Public post:

> `https://t.me/cryptonewsalertshq/6`

The post used the urgent path and did not replace the normal daily schedule.

### Urgent freshness edge case

During final review, one important risk was identified:

normal seed content can be older even when it is inserted into UIORI today.

Fixed:

> urgent freshness now uses the source publication timestamp, not UIORI insertion time.

This prevents stale incidents from being mislabeled as urgent.


No bad QA rows were intentionally left in the public feeds.

---

## 25. Channel personalities

### Crypto Airdrops & Apps

Fast, practical and skeptical.

Show friction, eligibility and risk.

### Crypto News & Alerts

High signal filtering.

Do not repost every headline.

### TON Mini Apps & Bots

Useful Telegram native product discovery.

### Crypto Tools & AI

Utility first.

No empty AI hype.

### Crypto Memes & News

Recognizable crypto culture and interaction.

### Crypto Wallets & Stablecoins

Calm practical money, payment and wallet information.

### Regional channels

Country relevance first.

Do not copy global posts without a genuine local reason.

---

## 26. Opportunity post standard

Opportunity posts should expose when available:

- Cost
- KYC
- Region
- Reward
- Deadline
- Risk
- Source

If a field cannot be confirmed:

> **Unknown**

Do not manufacture eligibility, rewards, deadlines or KYC requirements.

Dangerous patterns remain rejected.

---

## 27. Measurement

The publisher now records subscriber count snapshots for successful new posts.

Current metric snapshots:

> **11**

Broader measurement should later include when useful:

- 1 hour views;
- 6 hour views;
- 24 hour views;
- 72 hour views;
- forwards;
- reactions;
- tracked link clicks;
- subscriber change.

Do not overbuild advanced analytics while channels have almost no audience.

The immediate metric right now is:

> **consistent useful publishing without dead periods**

---

## 28. Growth rule

Do not buy subscribers equally across all ten channels.

Paid acquisition follows evidence.

Measure:

> spend → joins → retained joins → real post views → advertiser value

Subscriber count alone is not the goal.

Controlled subscriber acquisition begins after the channels have enough useful feed depth.

---

## 29. Seed content target

Each channel should naturally reach approximately:

> **20 to 30 useful organic posts**

Do not dump them in one burst.

The feed must demonstrate what the channel is for.

Cross promotion should normally begin after approximately:

> **12 to 15 useful organic posts**

Full network directory posts remain rare.

---

## 30. Commercial path

Current operating sequence:

1. keep all ten channels visibly active;
2. build useful feed depth;
3. inspect editorial quality periodically;
4. reach seed depth;
5. begin controlled subscriber acquisition;
6. compare retained acquisition cost and reader quality;
7. scale winning channels;
8. expose real reach metrics in the marketplace;
9. begin advertiser sales when inventory is genuinely sellable;
10. prove repeat advertiser demand;
11. onboard external channel partners later.

Ten owned channels are the launch wedge.

They are not the final marketplace.

---

## 31. Sponsored content

Advertiser sponsored content remains:

> **manually approved**

This is intentional commercial moderation.

It is not the current launch priority.

Current priority remains:

> **Telegram activity + useful content + seed depth**

---

## 32. Security boundary

Scheduler secrets remain in Supabase Vault.

No scheduler secret is exposed to:

- GitHub;
- frontend JavaScript;
- HTML;
- browser readable database rows.

Internal editorial tables have RLS enabled and no normal browser policies.

The security advisor reports server only editorial tables as:

> **RLS enabled with no policy**

This is intentional.

Health advisor after V58:

> **no health lints**

Historical advisory:

> **Leaked Password Protection Disabled**

Founder decision remains unchanged:

> stay on the current Supabase Free plan and do not upgrade solely for this setting.

---

## 33. Legacy status

Mellowtel, reward earning and bandwidth sharing remain closed directions.

Do not rebuild:

- earning activation;
- bandwidth sharing;
- reward levels;
- reward withdrawals;
- old heartbeat participation logic.

The old site remains readable at:

> `pre-marketplace-cutover-2026-11-16`

Use only as a design and implementation reference.

---

## 34. Current overall status

### Marketplace

> **READY / PRODUCTION**

### Payments

> **IMPLEMENTED**

### Telegram channels

> **10 ACTIVE**

### Source coverage

> **5 to 7 mapped sources per channel**

### Active source records

> **33**

### Urgent monitored sources

> **12**

### Source mappings

> **61**

### Organic publishing

> **AUTOMATIC**

### Original fallback publishing

> **AUTOMATIC**

### Meme publishing

> **AUTOMATIC**

### Publisher

> **LIVE**

### Weekly operating target

> **60 to 80 useful posts**

### Default network rhythm

> **about 70 posts per week**

### Current queue

> **0 pending / 0 failed**

### Urgent publishing

> **LIVE / every 5 minutes**

### Automation stage

> **CLOSED**

### Current business focus

> **daily activity → seed depth → audience growth → measurement → advertiser proof**

---

## 35. Marketing acquisition phase

The Telegram automation build remains:

> **CLOSED**

The current project focus is now:

> **real subscriber acquisition**

Marketing budget:

> **approximately $20 per month**

Hard rule:

> **no bot traffic and no purchased fake subscribers**

The goal is not to make all ten subscriber counters move equally.

The goal is to acquire real readers cheaply enough that the strongest channels can become credible advertising inventory.

Initial acquisition strategy:

> **grow one or two entry channels first, then use the network to cross promote relevant readers**

The current leading entry channel is:

> **Crypto Airdrops & Apps**

Reason:

> its value proposition is immediately understandable to a cold crypto audience and matches the type of inventory available cheaply in Telegram advertising marketplaces.

Do not split the monthly budget equally across all ten channels.

Preferred early test shape:

> **3 to 5 small placements, usually around $3 to $6 each**

A placement is a test.

A channel that sends no useful subscribers should not receive repeat spend.

---

## 36. Advertising marketplaces

### Telega.io

Telega remains useful as:

> **placement discovery + ordering + marketplace protection**

UIORI does not trust a channel merely because it is listed on Telega.

Current remaining Telega balance should be used only on a candidate that passes the UIORI Checker.

Do not spend the balance merely to empty the account.

### Other marketplaces

Other marketplaces may be considered later when they offer clearly better inventory or pricing.

Do not multiply tools before the current Telega testing loop has produced evidence.

### Official Telegram Ads

Not the primary route at the present budget.

The current budget is better suited to small direct channel placements where one test can be evaluated independently.

---

## 37. UIORI Checker — LIVE

A private internal placement checker is now part of the UIORI admin.

Admin route:

> `/admin/checker/`

Navigation position:

> **Moderation → UIORI Checker → Settings**

Production commit:

> `879ca5e6e1ff6742f5aa9dbeb99709cd697ed3e6`

The page was rendered and reviewed at:

- desktop;
- tablet;
- mobile.

All three layouts passed before the commit to `main`.

Backend function:

> `channel-checker`

Current production version:

> **5**

Private snapshot table:

> `channel_checker_snapshots`

The table is server controlled with RLS enabled and no normal browser policies.

The checker accepts:

- `@channelname`;
- public `t.me/channelname` links.

Current outputs include:

- current subscribers;
- latest public post time;
- posts per week;
- recent public post sample;
- average views;
- median views;
- P25 and P75 views;
- median reach as a percentage of subscribers;
- reactions when Telegram exposes them publicly;
- reach consistency;
- unusual best post versus median comparison;
- explicitly marked sponsored post percentage;
- UIORI subscriber history from the first check forward;
- a simple **Good / Caution / Avoid** signal;
- plain reasons behind that signal.

The checker intentionally does **not** claim a bot percentage.

Telegram does not expose a reliable public bot percentage to outside channel analysts.

UIORI judges observable reach behavior instead.

Large channel scoring was live tested against Cointelegraph.

The test confirmed that low percentage reach alone should not automatically mean Avoid when absolute reach is still meaningful.

The current scoring therefore treats very low reach more carefully and leaves price as part of the final buying decision.

V5 adds two important protections:

- **activity quality**: a channel cannot receive Good merely because it posted today if it normally posts too rarely;
- **recent mature reach**: UIORI compares newer posts that have had enough time to collect views against the older sample.

This prevents old accumulated views from making a currently weak channel look healthy.

The checker verdict is only the first gate.

The second gate is:

> **audience fit**

A channel with healthy mechanics can still be rejected when the audience is wrong for the UIORI channel being promoted.

### Historical growth limitation

UIORI cannot reconstruct competitor subscriber history from before UIORI started tracking the channel.

From the first check onward:

> **UIORI builds its own subscriber history for free**

For older historical growth only:

> **Trigram Lens is optional**

TGStat Pro and Telemetr paid subscriptions are not required for the current $20 monthly acquisition budget.

### Implementation decision

The approved checker concept was implemented directly in the existing Supabase backend using Telegram public channel data.

A separate Python or Telethon hosting service was not added because it was unnecessary for the current buying decision metrics and would create another service, credential set and deployment surface.

If a future metric genuinely requires MTProto access that public Telegram pages cannot provide, Telethon can be reconsidered then.

---

## 38. Marketing operating loop

The acquisition workflow is now:

> **find candidate on Telega → paste handle into UIORI Checker → inspect public performance → judge audience fit → use Trigram only if older growth history matters → buy a small placement or reject**

Do not pay for duplicate analytics subscriptions at the current budget.

For every placement, record:

> **cost → subscribers gained → retained subscribers → post views from those readers**

The first question is not:

> Which channel has the biggest subscriber count?

It is:

> **Which placement gives UIORI the cheapest real retained reader?**

Do not claim certainty that a placement will convert.

No marketplace can guarantee that.

Reduce risk by rejecting weak channels before spending and repeating only placements that actually produce useful subscribers.

---

## 39. V61 acquisition reference list

This list is the current reusable buying reference.

`IN` means the channel may receive a small paid test when the price still makes sense.

`OUT` means do not spend current acquisition budget there unless new evidence materially changes the decision.

| Channel | Status | Current reason |
| --- | --- | --- |
| `@ETHIO_TECH_NET` | **IN** | Strong activity, consistent reach, useful crypto and airdrop overlap. Recent mature reach about 9.5%. |
| `@ethioteftef444` | **IN** | Strong consistency, active feed and relevant online earning and crypto audience. Recent mature reach about 15.6%. |
| `@forexsignal567` | **IN** | Strong current reach and consistency. Trading audience overlaps crypto sufficiently for a controlled test. |
| `@nairobianremarks` | **IN** | Strong reach and current activity. Audience is broader wealth and money, so test rather than scale immediately. |
| `@ashesvpn` | **IN — cheap test only** | UIORI and Telega reach estimates are close. Mixed audience, but low placement price can justify a small experiment. |
| `@ethio_free_internet_1` | **IN — cheap test only** | Percentage reach is modest but absolute current views are meaningful if placement price remains very low. |
| `@safaricom_free_internet_1` | **OUT** | Recent mature reach is much weaker than older history. Current to old reach ratio is about 0.20. |
| `@FreeBinanceBoxes` | **OUT** | Recent mature reach dropped heavily, feed is promotion heavy, and a previous UIORI ad produced zero subscribers. |
| `@Crypto_PremiumPro` | **OUT** | Strong old views but only about 0.3 posts per week. Current activity is too weak for our budget. |
| `@ALOKRAJ_RSSB_Crypto` | **OUT** | Healthy mechanics but wrong audience. Feed is mainly Indian RSSB, exam and recruitment content rather than crypto readers. |
| `@CryptoClasherss` | **OUT** | Low current reach relative to subscriber count and feed is dominated by local free internet and task content. |
| `@visiondcrypt` | **OUT** | Strong historical reach but low posting frequency and aggressive trading, betting and earning promotions. |
| `@iNetTechy254` | **OUT** | Mostly free internet, WiFi and technical service content. Weak fit for the current acquisition goal. |
| `@proyectosAct` | **OUT** | Very low posting frequency, unstable reach and recent reach far below the older sample. |
| `@Cryptos_News_Info` | **OUT** | High historical percentage reach but very low posting frequency and weak consistency. |
| `@free_internet_official` | **OUT** | Very weak reach relative to subscriber count and extremely poor consistency. |
| `@Binanceairdropsclaim` | **OUT for now** | Relevant audience but recent mature reach is materially below the older sample and consistency is weak. |
| `@cryptomarket7725` | **OUT** | Channel is effectively dormant. |
| `@MN_incomebd` | **OUT** | Mostly Ethiopian free internet and configuration content rather than a clean crypto audience. |
| `@Ethio_free_EFI` | **OUT** | Recent mature reach is extremely weak. |
| Crypto Fin | **OUT** | Private or invite based channel cannot be independently audited through the public checker. |

Permanent lesson:

> **Good mechanics do not automatically mean buy.**

UIORI checks:

> **channel health first → audience fit second → price third**

A channel only enters a paid test when all three are acceptable.

---

## 40. First Telega balance decision

Current Telega balance:

> **$4.60**

Decision:

> **do not wait 10 days to begin learning**

Use a small part of the existing balance now for the first controlled pilot.

Do **not** spend the entire $4.60 merely because it is available.

Preferred first pilot:

1. `@ETHIO_TECH_NET` — approximately **$1.44** at the observed Telega price;
2. `@ashesvpn` — approximately **$1.55** at the observed Telega price.

Expected first pilot spend:

> **about $2.99**

Expected balance left:

> **about $1.61**

Reason for choosing two placements now:

- the goal of the first test is learning, not scale;
- waiting 10 days gives UIORI no conversion data;
- two different audiences give an early comparison;
- if the ad creative or destination channel converts poorly, UIORI learns that before committing the next $20;
- the remaining balance preserves optionality;
- next month's $20 can then be spent using actual conversion evidence rather than only channel analytics.

Do not spread $4.60 across four or five tiny tests.

Two placements are enough for the first signal.

The first promoted destination remains:

> **Crypto Airdrops & Apps**

For every first pilot placement record:

- exact spend;
- placement channel;
- publication time;
- UIORI destination channel subscriber count immediately before;
- subscriber count after 24 hours;
- subscriber count after 72 hours;
- retained count after 7 days;
- approximate cost per retained subscriber.

A placement that produces zero useful subscribers should not receive repeat spend without a strong reason.

---

## 41. What is next

Do not reopen Telegram automation unless a real production bug appears.

Immediate acquisition step:

> **run the two small Telega pilot placements and measure actual subscriber conversion**

Do not judge the result from Telega clicks alone.

The business signal is:

> **real retained Telegram subscribers**

After the pilot:

- keep the channels that convert;
- reject channels that do not;
- use the next $20 primarily on proven winners plus one or two new controlled candidates.

The next business milestone remains:

> **real retained subscribers on the strongest entry channel**

---

## 42. Canonical handoff rule for V62 and later

The newest UIORI Telegram Business Plan file is always:

> **the current live project handoff**

It is **not** an archive.

Only older superseded versions become archives.

Every new version must:

1. replace outdated current facts;
2. remove superseded wording;
3. preserve decisions that still affect the project;
4. record actual marketing experiments and results;
5. keep the current IN and OUT acquisition reference updated;
6. stay concise enough to carry into the next chat;
7. never grow into a historical transcript.

The latest version must always tell the next assistant:

> **what UIORI is, how we work, what is live, what is settled, what we are doing now, and what happens next.**
