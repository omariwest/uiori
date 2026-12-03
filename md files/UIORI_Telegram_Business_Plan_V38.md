# UIORI Telegram Business Plan — V38

**Updated:** 15 November 2026
**Project:** UIORI
**Phase:** Execution — marketplace migration on isolated GitHub branch

## 1. New UIORI identity — locked

UIORI is now an **independent Telegram advertising marketplace**.

Telegram is infrastructure and distribution. UIORI is the commercial layer.

UIORI should eventually own:
- advertiser relationship;
- public channel catalog;
- channel metrics;
- pricing and placement formats;
- campaign checkout;
- crypto funding;
- moderation;
- scheduling;
- delivery verification;
- reporting;
- future channel-partner onboarding;
- marketplace commission.

The first channels may be operated by UIORI, but the website should present itself as the marketplace from day one.

The first channels are the launch wedge that prevents UIORI from opening an empty two-sided marketplace.

---

## 2. Target customer

The primary website user is now the **advertiser**.

Likely early buyers:
- Telegram Mini App teams;
- TON / Web3 apps;
- wallets;
- exchanges and fintech products that pass review;
- crypto/AI tools;
- security products;
- SaaS products serving Telegram/Web3 users;
- project launches;
- media/news products;
- agencies and recurring media buyers later.

The advertiser's core questions are:
1. Are these users real?
2. What reach am I actually buying?
3. Will my post really be published?
4. Is the price reasonable?
5. Can I compare channels quickly?
6. Can I trust UIORI with my money?
7. What proof do I receive after delivery?

The new UI must answer those questions before asking for payment.

---

## 3. Five direct competitors

### 1. Telega.io

Current public catalog: roughly **7,694 channels**.

Main mechanics:
- topic/region/search filters;
- subscribers, views, ERR, CPM, price;
- 1/24, 2/48, 3/72, native, forwards and longer formats;
- shopping cart;
- ratings;
- Hot Deals;
- repeat/bulk discounts;
- personalized discounts;
- campaign analytics;
- automatic screenshots;
- autoreplacement when a channel rejects;
- managed campaign packages.

Current channel-owner service commission: **12.5%**.

**Psychology:** abundance, shopping familiarity, social proof, price anchoring, discounts, convenience.

**UIORI lesson:** make Telegram reach feel like a product the advertiser can compare and purchase.

---

### 2. TeleTarget

Current positioning:
- **6,000+ channels**;
- launch in about **5 minutes**;
- bot-based creative preparation;
- automated publication control;
- automatic refund when delivery fails;
- card and crypto funding.

**Psychology:** speed, effort reduction, certainty.

**UIORI lesson:** the buyer should feel:

> pick → pay → publish → verify

not “learn a complicated ad platform.”

---

### 3. Trigram

Current model:
- public channel catalog;
- exact-hour booking;
- USDT payment;
- money held until delivery;
- automated bot publishing;
- automatic refund;
- metrics read from Telegram;
- completed-deal reputation;
- website + bot + Mini App;
- current fee structure totals 10%.

**Psychology:** risk reversal, proof, control, crypto-native familiarity.

**UIORI lesson:** advertiser money must not feel like it disappears into a black box.

---

### 4. PAYchat Ads

Current public catalog: roughly **2,382 channels**.

Mechanics:
- subscribers;
- average views;
- ERR;
- visible price;
- verified-owner badge;
- 24-hour placement;
- Smart Match;
- escrow/protection framing;
- 0% advertiser-fee positioning.

**Psychology:** simplicity, verified identity, decision assistance, low fee anxiety.

**UIORI lesson:** a smaller marketplace can beat a larger one on clarity.

---

### 5. Pomogach

Mechanics:
- owner-direct prices;
- automatic bulk discounts;
- temporary Hot Deals;
- buyer can propose a lower price;
- managed campaign options;
- campaign reporting.

**Psychology:** bargain value, legitimate scarcity, negotiation, assisted confidence.

**UIORI lesson:** real available-slot discounts can later become a growth feature. Never fake countdowns or scarcity.

---

## 4. Major substitutes for advertiser budget

### Official Telegram Ads

This is not the same product as UIORI, but it competes for the same budget.

Telegram sells sponsored-message impressions using CPM bidding.

Official current minimum CPM:

> **0.1 TON per 1,000 impressions**

Advertisers can target public channels.

### AdsGram

Competes for Telegram growth budgets through:
- Mini App ads;
- inline ads;
- bot messages;
- channel posts;
- official Telegram Ads;
- CPM/CPC/tCPA optimization.

UIORI therefore competes against both marketplaces **and** performance-ad platforms.

---

## 5. Psychological positioning for UIORI

Do not make UIORI look like:
- a casino;
- a token project;
- an airdrop scam page;
- a dark-neon crypto dashboard;
- another generic marketing agency.

The site is receiving advertiser money.

The correct feeling is:

> **clean marketplace + financial control + Telegram-native speed**

### Recommended headline

> **Advertise on Telegram channels people actually read.**

This attacks the advertiser's biggest fear: fake subscribers and dead reach.

### Supporting message

> Compare real reach, audience, price and placement options. Book sponsored posts and track delivery from one marketplace.

### Primary CTA

**Browse channels**

### Secondary CTA

**How it works**

Later:

**List your channel**

---

## 6. Psychological mechanisms UIORI should use

### Trust before hype

Lead with:
- real views;
- recent metrics;
- price;
- delivery terms;
- verification.

Do not lead with “reach millions.”

### Risk reversal

Make this obvious near checkout:

> **No valid delivery → refund / balance return.**

### Evidence

Channel cards should ultimately show:
- subscribers;
- recent/median views;
- ERR;
- topic;
- language;
- geography where measurable;
- price;
- placement format.

### Choice architecture

Default filters:
- topic;
- region;
- budget;
- views;
- format.

Advanced filters can expand.

### Progress effect

Order flow:

**1 Channels → 2 Creative → 3 Schedule → 4 Payment**

### Social proof

Use only real numbers:
- completed placements;
- repeat buyers;
- verified channels;
- delivered campaigns.

### Honest scarcity

Later:
- real available dates;
- booked slots;
- genuine temporary owner discounts.

### Lower perceived effort

The marketplace should repeatedly communicate:

> **You do not need to DM ten channel owners.**

---

## 7. Visual identity

Keep the current UIORI wordmark.

Keep the existing:
- Inter typography;
- white/light surfaces;
- dark ink;
- UIORI accent color;
- soft borders;
- rounded cards;
- subtle shadows;
- restrained animation.

Do **not** turn the brand into stereotypical crypto design.

Telegram blue may be used as a functional accent, but UIORI must not look like an official Telegram product.

---

## 8. Current frontend audit

Connected repo:

`omariwest/uiori`

The current CSS system is worth reusing.

### Keep/adapt

Layout:
- `header.css`
- `footer.css`
- `container.css`
- `app-shell.css`
- `admin-shell.css`

Components:
- `buttons.css`
- `cards.css`
- `forms.css`
- `filters.css`
- `select.css`
- `tables.css`
- `badges.css`
- `alerts.css`

The existing desktop header + mobile hamburger behavior should remain.

The existing responsive app/admin shells should remain.

---

## 9. New public site structure

### `/`

Landing page:
1. Hero + marketplace CTA/search
2. Trust strip
3. Featured/available channels
4. How buying works
5. Why UIORI
6. Placement protection
7. Channel-owner teaser
8. FAQ
9. Existing footer

### `/marketplace/`

Catalog:
- search;
- topic;
- region;
- language;
- budget;
- subscribers;
- views;
- ERR;
- price;
- format;
- sorting.

### Channel detail

Initial fields:
- channel name/avatar;
- category;
- language/region;
- subscribers;
- recent/median views;
- ERR;
- formats;
- price;
- description;
- ad rules;
- availability;
- Book placement.

### `/how-it-works/`

Rewrite fully around:

1. Find channels
2. Create campaign
3. Fund order
4. Delivery verified

### Later `/for-channels/`

Only once partner onboarding exists.

### Keep structurally and rewrite where needed

- `/about/`
- `/contact/`
- `/faq/`
- `/login/`
- `/signup/`
- `/forgot-password/`
- `/reset-password/`
- `/auth/confirm/`
- `/privacy/`
- `/terms/`

Add:
- `/advertising-policy/`
- `/refund-policy/`
- `/publisher-terms/` later.

Remove old earning routes after cutover.

---

## 10. Advertiser dashboard

Reuse the current app shell.

Old:
- Overview
- Earn
- Wallet
- Settings

New:
- **Overview**
- **Campaigns**
- **Saved**
- **Billing**
- **Settings**

Primary dashboard CTA:

> **New campaign**

### Campaign states

- Draft
- Review
- Funded
- Scheduled
- Live
- Completed
- Cancelled / Refunded

---

## 11. Admin structure

Reuse the existing admin shell.

Old:
- Overview
- Users
- Withdrawals
- Reviews
- Settings

New:
- **Overview**
- **Channels**
- **Campaigns**
- **Advertisers**
- **Payments**
- **Moderation**
- **Settings**

No need to rebuild the admin navigation/layout system.

---

## 12. Backend audit

Connected Supabase project:

`UIORI`

Current live counts inspected:
- **91 auth users**
- **91 profile rows**
- **14 profile-picture objects**

Legacy business tables include:
- reward accounts/events/milestones;
- earning connections;
- progress levels;
- withdrawals;
- payout destinations;
- reward periods/allocations;
- earning acknowledgements;
- verified support days;
- Mellowtel/reward private settings.

Legacy Edge Functions include:
- `earning-activation`
- `wallet`
- `admin-withdrawal`
- `admin-review`
- `admin-reward-period`

Useful infrastructure to keep/adapt:
- Supabase Auth;
- Google OAuth;
- email/password auth;
- confirm/reset flows;
- admin identity;
- `contact`;
- `delete-account`;
- `admin-data` after rewrite;
- `public-config` after rewrite.

---

## 13. Security finding

The Supabase schema inspector flagged RLS disabled on:

- `private.admin_allowlist`
- `private.reward_engine_settings`
- `private.withdrawal_rules`
- `private.earning_provider_settings`

Three are legacy and should disappear during cleanup.

`private.admin_allowlist` remains useful and should be hardened deliberately.

Do **not** blindly enable RLS now because its access policy must first be designed.

Supabase's current security advisor also reports:

> **Leaked Password Protection Disabled**

Handle this during the auth/security migration.

No backend change was made in V31.

---

## 14. Minimal marketplace schema

Do not create the final giant marketplace immediately.

Initial core:

### `profiles`
Simplified:
- user_id;
- display/business name;
- role;
- timestamps.

No earning state.
No profile-photo dependency unless later needed.

### `channels`
- id
- slug
- telegram_handle
- display_name
- description
- category
- language
- region
- ownership_type
- status
- verified_at

### `channel_metrics`
- channel_id
- subscribers
- recent_views
- median_views
- err
- measured_at

### `channel_offers`
- channel_id
- format
- price
- currency
- active

### `campaigns`
- advertiser_id
- title
- creative
- destination
- status
- total_amount

### `placements`
- campaign_id
- channel_id
- offer_id
- scheduled_at
- published_at
- telegram_message_url
- status
- delivery_verified_at

### `payments`
- advertiser_id
- campaign_id
- amount
- asset/network
- status
- transaction_ref

### `favorites`
- user_id
- channel_id

Partner payout/dispute tables wait until partner onboarding.

---

## 15. Legacy cleanup rule

The founder has authorized deletion of old UIORI user/reward data.

Do **not** delete it before the replacement works.

Correct sequence:

1. Add new schema alongside old.
2. Build new frontend.
3. Verify Auth/Google login/reset.
4. Verify advertiser dashboard.
5. Verify campaign flow.
6. Verify admin.
7. Verify payment/refund states.
8. Full responsive QA.
9. Cut over production frontend.
10. Confirm old code/functions are unused.
11. Delete all old random users except required admin account(s).
12. Delete old profile-picture objects.
13. Drop earning/reward/withdrawal tables.
14. Remove obsolete Edge Functions.
15. Run security/performance advisors.
16. Final production QA.

This prevents us from breaking the current site in the middle of the migration.

---

# 16. Execution roadmap

## Task 1 — Identity + competitor + site architecture

**DONE in V31.**

## Task 2 — First 10 Telegram channels

**NEXT, separate chat answer as requested.**

Deliver:
- 10 exact channel concepts;
- primary keyword;
- 2 supporting topics;
- global/country target;
- proposed display name;
- @username families;
- advertiser fit;
- user hook;
- reason the channel belongs in the first 10.

No channel creation yet.

## Task 3 — Content/automation system

Separate answer:
- source whitelist;
- posting cadence;
- news/meme/opportunity mix;
- trust labels;
- bot workflow;
- human review gates;
- sponsored-post policy.

## Task 4 — Marketing + subscriber acquisition

Separate answer:
- organic seed;
- cross-promotion;
- related-channel buys;
- official Telegram Ads;
- auction test;
- CPJ;
- 7/30-day retained CPJ;
- stop/scale rules.

## Task 5 — Landing-page conversion

First frontend implementation.

Reuse current header/footer/CSS.

Change only:
- hero;
- navigation labels;
- marketplace sections;
- old earning copy/meta.

Render/QA before commit.

## Task 6 — Marketplace catalog frontend

Build `/marketplace/`.

Reuse:
- filters;
- cards;
- selects;
- forms.

No checkout yet.

## Task 7 — Marketplace database v1

Create minimal new schema alongside old system.

Correct RLS from day one.

## Task 8 — Advertiser dashboard conversion

Reuse app shell.

Replace reward/earning UI with campaign/billing UI.

## Task 9 — Campaign order flow

**Channels → Creative → Schedule → Review → Payment**

## Task 10 — Admin conversion

Reuse shell.

Replace old reward operations with channels/campaigns/advertisers/payments/moderation.

## Task 11 — Crypto payment/accounting

Choose:
- asset;
- network;
- invoice/deposit method;
- confirmations;
- refund flow;
- treasury;
- ledger.

Never mark an unconfirmed transaction funded.

## Task 12 — Legal rewrite

Terms, Privacy, Advertising Policy, Refund Policy.

## Task 13 — Full responsive QA

Desktop, laptop, tablet, large phone, small phone.

Preserve the current polished responsive behavior.

## Task 14 — Production cutover

Only after all new flows pass.

## Task 15 — Legacy deletion

Delete old users/data/functions/assets only after successful cutover.

## Task 16 — UIORI Partners

Only after UIORI has repeat advertisers.

---

# 17. Telegram auction — Scenario A: UIORI buying subscribers

The founder's understanding is basically correct.

Official Telegram Ads uses CPM bidding.

Current official minimum:

> **0.1 TON per 1,000 impressions**

That is a floor, not guaranteed delivery.

In competitive crypto placements, a 0.1 TON bid may deliver slowly or lose inventory to higher bids.

Do not simply bid higher blindly.

Optimize:

> **cost per retained subscriber**

Measure:

**bid → impressions → joins → 7/30-day retained joins → real post views**

A higher CPM can still be better if it produces much better retained subscribers.

Official Telegram Ads reports channel joins / bot starts attributable to the ad.

---

# 18. Direct UIORI ads — Scenario B

Correct:

> **There is no Telegram Ads auction when an advertiser buys a native post directly from UIORI.**

Example:

- our channel has 25K subscribers;
- 6K median views;
- UIORI lists 1/24 for $20;
- advertiser pays UIORI $20;
- UIORI publishes the post.

Telegram's official CPM auction does not set that price.

### If UIORI owns the channel

UIORI keeps the placement revenue, minus operating/payment/tax costs.

### If a future partner owns the channel

Advertiser pays UIORI.

UIORI pays the partner's share and keeps marketplace commission.

---

# 19. Telegram native creator revenue

Telegram currently states that owners of eligible public channels with at least **1,000 subscribers** can receive **50% of Telegram's revenue from sponsored ads shown in their channels**.

But:
- eligibility may vary;
- valid impressions determine rewards;
- Telegram says the program may change;
- withdrawals are currently handled through Fragment.

Therefore:

> **Telegram creator revenue = $0 in UIORI's base forecast.**

Any native revenue is bonus income.

UIORI's primary engine remains:

> **advertiser → UIORI → native channel placement**

---

# 20. Three separate Telegram money flows

### 1. Official Telegram Ads
UIORI = **buyer**

Goal: acquire real subscribers.

Pricing: CPM auction.

### 2. UIORI marketplace placements
UIORI = **seller / marketplace**

Goal: monetize channel reach.

Pricing: fixed channel price.

### 3. Telegram creator revenue
UIORI = **channel owner receiving optional platform rewards**

Goal: bonus income.

Pricing/revenue controlled by Telegram.

These can coexist.

---

# 21. Current business roadmap

### Phase 1 — brainstorming
**CLOSED**

### Phase 2 — Telegram market validation
**DONE**

### Phase 3 — 12-channel competitor research / crypto vertical
**DONE in V30**

### Phase 4 — UIORI marketplace identity, competitors, UI/backend migration plan
**DONE in V31**

### Phase 5 — first 10 channels
**NEXT: V32**

### Phase 6 — content/automation
V33

### Phase 7 — subscriber acquisition / auction economics
V34

### Phase 8 — marketplace implementation
After business/channel structure is locked.

### Phase 9 — first direct advertiser sale
Major commercial proof.

### Phase 10 — repeat advertisers
Marketplace validation.

### Phase 11 — external channel partners
UIORI becomes a true multi-owner exchange.

---

## Sources

Direct competitors:
- https://telega.io/
- https://telega.io/catalog
- https://telega.io/faq
- https://teletarget.com/
- https://trigram.site/
- https://paychatads.com/
- https://pomogach.io/

Substitutes:
- https://ads.telegram.org/
- https://ads.telegram.org/getting-started/
- https://adsgram.ai/
- https://docs.adsgram.ai/advertiser/

Telegram creator revenue:
- https://telegram.org/blog/monetization-for-channels
- https://telegram.org/tos/content-creator-rewards

Internal systems inspected:
- GitHub: `omariwest/uiori`
- Supabase: `UIORI`

**V31 changed nothing in production.**

---

# V32 — First 10 Telegram channels

## 22. Network design principle

UIORI should not create ten random crypto channels.

The first ten should function as a **portfolio of advertising inventory**.

Each channel gets:

- one primary search/topic keyword;
- two tightly adjacent supporting topics;
- a clear repeat reason for users to open it;
- a clear advertiser class;
- a role inside the overall UIORI network.

The network should deliberately mix:

1. broad audience channels;
2. high-commercial-intent channels;
3. viral/shareable channels;
4. practical/trust channels;
5. country-specific inventory.

This creates more useful advertising packages than ten copies of "Crypto News."

Telegram does not publish a ranking formula guaranteeing that keyword-stuffed names rank higher. Public usernames/titles, public-post search, Similar Channels, real audience overlap and content activity all matter as discovery surfaces. Therefore V32 uses **keyword-first titles without spam-like stuffing**.

Important: exact @username availability must be checked inside Telegram immediately before reservation. Web search is not authoritative enough to guarantee availability. One candidate previously considered, `@CryptoAirdropRadar`, is already in use and is therefore excluded.

---

# 23. Channel 1 — Crypto Airdrops & Apps

## Proposed display name

> **Crypto Airdrops & Apps**

## Primary keyword

`crypto airdrops`

## Supporting pillars

- new crypto / Web3 apps;
- testnets, quests and no/low-cost participation opportunities.

## Audience

Global English.

## User hook

> **Find worthwhile crypto opportunities without searching 20 projects yourself.**

## Editorial advantage

Every opportunity should be labeled clearly:

- Free / deposit required;
- KYC: Yes / No / Unknown;
- region restrictions;
- reward type;
- official source;
- risk note.

That trust layer should distinguish this channel from ordinary "airdrop spam."

## Advertisers

- Web3 apps;
- Mini Apps;
- wallets;
- exchanges;
- project launches;
- quest platforms;
- infrastructure products.

## Username families to check

- `@CryptoAirdropsApps`
- `@CryptoDropsApps`
- `@AirdropAppsDaily`
- `@CryptoAirdropDesk`

## Why it belongs in the first 10

This is the strongest alignment between **what the audience wants** and **what crypto advertisers pay to acquire**.

Current proof of demand:
- Airdrop Finder has roughly 500K+ subscribers;
- AirdropAlert's Telegram channel is near 200K;
- Telega lists dedicated Airdrops as its own topic;
- country-specific airdrop communities are active in India and Indonesia.

**Priority: #1.**

---

# 24. Channel 2 — Crypto News & Alerts

## Proposed display name

> **Crypto News & Alerts**

## Primary keyword

`crypto news`

## Supporting pillars

- regulation / institutional news;
- hacks, security incidents and high-impact market alerts.

## Audience

Global English.

## User hook

> **Only the crypto news worth interrupting your day for.**

Do not compete by reposting every headline.

Compete by filtering.

## Advertisers

Almost the whole crypto-advertiser universe:

- exchanges;
- wallets;
- tools;
- analytics;
- fintech;
- Web3 projects;
- media;
- apps.

## Username families

- `@CryptoNewsAlertsHQ`
- `@CryptoNewsBrief`
- `@CryptoAlertDesk`
- `@CryptoNewsWireHQ`

## Why it belongs

Crypto News channels have some of the strongest proven order histories in the Telega sample.

Current examples include:
- 23.6K-subscriber Crypto News with ~3.5K average views and 1,125 completed orders;
- another 9.7K-subscriber Crypto News channel with ~1.2K views and 764 completed orders.

**Role:** broad advertiser inventory + benchmark/control channel.

**Priority: #2.**

---

# 25. Channel 3 — TON Mini Apps & Bots

## Proposed display name

> **TON Mini Apps & Bots**

## Primary keyword

`TON Mini Apps`

## Supporting pillars

- useful Telegram bots;
- Telegram-native tools/apps.

## Audience

Global English, Telegram-native.

## User hook

> **Discover what is actually worth opening inside Telegram.**

## Content

- Mini App discovery;
- short reviews;
- launch alerts;
- feature changes;
- safety notes;
- practical bot/tool recommendations.

## Advertisers

Extremely clean fit:

- Mini App developers;
- Telegram bots;
- TON projects;
- game/app developers;
- wallets;
- Telegram-native SaaS.

## Username families

- `@TONMiniAppsDaily`
- `@TONAppsBots`
- `@MiniAppsTON`
- `@TONAppDesk`

## Why it belongs

This channel has lower total audience potential than generic crypto, but one of the **highest advertiser-audience matches**.

FindMini and other Mini App discovery channels already demonstrate the content behavior, while Telega's very small "Directories of Channels & Bots" category shows relatively limited marketplace inventory compared with broad crypto.

**Priority: #3.**

---

# 26. Channel 4 — Crypto Tools & AI

## Proposed display name

> **Crypto Tools & AI**

## Primary keyword

`crypto tools`

## Supporting pillars

- AI tools for crypto/Web3 users;
- analytics, tracking and productivity utilities.

## Audience

Global English.

## User hook

> **Useful tools, not another token feed.**

## Advertisers

- crypto analytics;
- portfolio trackers;
- AI tools;
- SaaS;
- security products;
- browser extensions;
- developer tools;
- wallets.

## Username families

- `@CryptoToolsAI`
- `@CryptoToolboxDaily`
- `@Web3ToolsAI`
- `@CryptoToolsDesk`

## Why it belongs

It attracts a commercially useful audience without becoming a trading-signals channel.

The Telega AI-tools market also shows that 20K+ specialized tool audiences can generate recurring ad orders.

**Priority: #4.**

---

# 27. Channel 5 — Crypto Memes & News

## Proposed display name

> **Crypto Memes & News**

## Primary keyword

`crypto memes`

## Supporting pillars

- short market/news context;
- trending crypto culture.

## Audience

Global English.

## User hook

> **Laugh at the market and still know what happened.**

## Content

- original/credited memes;
- polls;
- trending market jokes;
- short news captions;
- occasional useful explainers.

Do not turn it into a memecoin pump channel.

## Advertisers

- mass-market crypto apps;
- wallets;
- exchanges;
- games;
- consumer Web3 products.

## Username families

- `@CryptoMemesNews`
- `@CryptoMemeWire`
- `@CryptoMemesDailyHQ`
- `@CryptoMemeDesk`

## Why it belongs

Memes add **shareability** that the other channels lack.

Current public crypto-meme channels show strong view-to-subscriber ratios and large audiences, while some huge channels combine news + memes to reduce content fatigue.

**Priority: #5.**

---

# 28. Channel 6 — Crypto Wallets & Stablecoins

## Proposed display name

> **Crypto Wallets & Stablecoins**

## Primary keyword

`crypto wallets`

## Supporting pillars

- stablecoins / payments;
- security and scam alerts.

## Audience

Global English with emerging-market relevance.

## User hook

> **Use crypto safely — wallets, stablecoins, payments and important alerts.**

## Content

- wallet/app launches;
- stablecoin/payment developments;
- wallet safety;
- phishing/scam warnings;
- network/fee changes;
- cross-border crypto tools.

## Advertisers

- wallets;
- payment apps;
- stablecoin products;
- fintech;
- exchanges;
- security tools;
- remittance/cross-border products.

## Username families

- `@CryptoWalletsDaily`
- `@WalletStablecoin`
- `@CryptoWalletDesk`
- `@StablecoinWallets`

## Why it belongs

This channel is commercially useful and especially relevant to emerging-market crypto use without depending on speculative trading.

Security becomes a supporting pillar instead of a weak standalone channel.

**Priority: #6.**

---

# 29. Channel 7 — Crypto India | Airdrops & Apps

## Proposed display name

> **Crypto India | Airdrops & Apps**

## Primary keyword

`Crypto India`

## Supporting pillars

- airdrops/opportunities;
- useful apps and Mini Apps.

## Audience

India.

Primary content language: English, with light natural Indian terminology only where appropriate. Do not force bad Hinglish.

## User hook

> **Crypto opportunities and apps that actually matter to Indian users.**

## Advertisers

- exchanges;
- wallets;
- crypto apps;
- Mini Apps;
- Web3 launches;
- fintech;
- local/regional campaigns.

## Username families

- `@CryptoIndiaApps`
- `@IndiaCryptoAirdrops`
- `@CryptoIndiaDaily`
- `@IndiaCryptoDesk`

## Why it belongs

Current TG Market indexing shows:
- roughly **203 cryptocurrency channels** associated with India;
- **29 Airdrops/tap-game channels** in India;
- several airdrop channels already in the 20K–110K range.

This is a crowded market — but it is crowded because there is real audience demand.

**Priority: #7.**

---

# 30. Channel 8 — Airdrop Indonesia | Crypto Apps

## Proposed display name

> **Airdrop Indonesia | Crypto Apps**

## Primary keyword

`Airdrop Indonesia`

## Supporting pillars

- Web3/crypto apps;
- testnets / practical crypto opportunities.

## Audience

Indonesia.

Primary content language: Bahasa Indonesia.

Translation/localization quality must be reviewed. Do not publish raw machine-translated financial claims.

## User hook

> **Airdrop dan aplikasi kripto yang layak dicoba — ringkas dan jelas.**

## Advertisers

- local exchanges;
- global exchanges targeting Indonesia;
- wallets;
- Web3 apps;
- Mini Apps;
- project launches.

## Username families

- `@AirdropIndonesiaApps`
- `@AirdropIDDaily`
- `@CryptoAppsIndonesia`
- `@AirdropIDDesk`

## Why it belongs

This may be one of the best regional wedges.

Current TG Market data shows:
- roughly **71 cryptocurrency channels** associated with Indonesia;
- only around **10 dedicated Airdrop/tap-game channels** in the current category snapshot;
- active Indonesian airdrop brands range from thousands to tens of thousands of subscribers;
- Airdrop Sultan Indonesia is around 36K+ subscribers and explicitly mixes airdrops, testnets, Web3 learning and job opportunities.

That is meaningful demand with less visible category saturation than India.

**Priority: #8.**

---

# 31. Channel 9 — Nigeria Crypto | News & Airdrops

## Proposed display name

> **Nigeria Crypto | News & Airdrops**

## Primary keyword

`Nigeria crypto`

## Supporting pillars

- airdrops/apps;
- stablecoin/payment news.

## Audience

Nigeria.

English.

## User hook

> **Crypto news and opportunities relevant to Nigeria — without the noise.**

## Advertisers

- exchanges;
- wallets;
- stablecoin/payments;
- fintech;
- Web3 apps;
- Mini Apps;
- project launches.

## Username families

- `@NigeriaCryptoDaily`
- `@NaijaCryptoNews`
- `@NigeriaCryptoApps`
- `@NaijaCryptoDesk`

Do not use `Crypto Pulse Nigeria`; an established channel already uses that identity.

## Why it belongs

Nigeria is one of the strongest regional crypto markets in our research.

Current TG Market indexing shows roughly **113 cryptocurrency channels**, with several very large channels:
- Simple Wallet ~1.5M;
- Naija Profit Zone ~930K;
- Crypto Pulse Nigeria ~820K+;
- multiple airdrop channels above 100K.

This is strong evidence of both audience and project-marketing activity.

**Priority: #9.**

---

# 32. Channel 10 — Kenya Crypto | Airdrops & Apps

## Proposed display name

> **Kenya Crypto | Airdrops & Apps**

## Primary keyword

`Kenya crypto`

## Supporting pillars

- legitimate crypto opportunities;
- wallets/stablecoins/apps.

## Audience

Kenya / East African English-speaking users, while keeping the title Kenya-specific.

## User hook

> **Useful crypto opportunities for Kenya — fast, practical and filtered.**

## Advertisers

- wallets;
- fintech;
- crypto apps;
- Web3 products;
- exchanges;
- stablecoin/remittance products.

## Username families

- `@KenyaCryptoDaily`
- `@KenyaCryptoApps`
- `@CryptoKenyaNews`
- `@KenyaCryptoDesk`

## Why it belongs

Kenya has direct commercial proof in the original Telega research:

**CRYPTO HUB**
- ~12.3K subscribers;
- ~1K average views;
- ~42 ad placements/month;
- 813 completed Telega orders;
- 310 repeats;
- $3 current 1/24 price.

Other Kenyan crypto channels also show hundreds of repeat orders.

This is more commercially proven for UIORI's initial network than Ethiopia.

### Why Ethiopia is not in the first 10

Ethiopia has real Telegram crypto communities, including ~12K-subscriber Amharic crypto education channels and a large official Binance Ethiopia community.

However:

- advertiser-demand evidence is weaker than Kenya/Nigeria;
- high-quality Amharic editorial QA adds operational complexity;
- first-10 slots should maximize proof, not geographic coverage.

**Ethiopia is the first regional expansion candidate after these 10.**

**Priority: #10.**

---

# 33. The ten-channel portfolio at a glance

| # | Proposed channel | Primary keyword | Target | Main commercial role |
|---|---|---|---|---|
| 1 | **Crypto Airdrops & Apps** | crypto airdrops | Global | Highest opportunity/app intent |
| 2 | **Crypto News & Alerts** | crypto news | Global | Broad advertiser inventory |
| 3 | **TON Mini Apps & Bots** | TON Mini Apps | Global | Telegram-native advertiser fit |
| 4 | **Crypto Tools & AI** | crypto tools | Global | SaaS/tool advertisers |
| 5 | **Crypto Memes & News** | crypto memes | Global | Viral/shareable growth |
| 6 | **Crypto Wallets & Stablecoins** | crypto wallets | Global/emerging markets | Fintech/wallet/payment inventory |
| 7 | **Crypto India \| Airdrops & Apps** | Crypto India | India | Major country inventory |
| 8 | **Airdrop Indonesia \| Crypto Apps** | Airdrop Indonesia | Indonesia | Lower-saturation regional wedge |
| 9 | **Nigeria Crypto \| News & Airdrops** | Nigeria crypto | Nigeria | High-adoption regional inventory |
| 10 | **Kenya Crypto \| Airdrops & Apps** | Kenya crypto | Kenya | Proven low-cost advertiser demand |

---

# 34. Do not split the marketing budget equally across ten channels

UIORI may reserve/create all ten identities and seed all ten.

But **do not buy 1,000 subscribers for every channel immediately**.

That would turn a deliberate experiment into a $10K+ vanity project if CAC is poor.

## Paid-growth test order

### Wave A — prove three different demand models

1. **Crypto Airdrops & Apps**
2. **Crypto News & Alerts**
3. **Crypto India | Airdrops & Apps**

Why:

- opportunity-intent channel;
- broad-news control channel;
- geographic channel.

This tells UIORI which kind of audience is cheapest and most commercially valuable.

### Wave B

4. TON Mini Apps & Bots  
5. Airdrop Indonesia | Crypto Apps  
6. Nigeria Crypto | News & Airdrops

### Wave C

7. Crypto Tools & AI  
8. Crypto Memes & News  
9. Crypto Wallets & Stablecoins  
10. Kenya Crypto | Airdrops & Apps

All ten can exist early, but **paid scale follows evidence**.

---

# 35. Subscriber-acquisition economics

## Official Telegram Ads

Telegram's official ad platform currently:

- uses CPM bidding;
- has a minimum CPM of 0.1 TON;
- lets advertisers target specific public channels;
- reports views and resulting channel joins.

Third-party 2026 crypto benchmarks are much less attractive than the 0.1 TON floor makes them look.

One large Telegram Ads data set reports:
- approximately **€1.05 per crypto-channel subscriber** on Euro accounts;
- median campaign around €0.93;
- large month-to-month variation.

Another agency data set puts finance/crypto subscribers around **€1.30–€1.37** in several campaigns.

These are not UIORI forecasts.

They show why UIORI must optimize **subscriber LTV**, not CPM.

## Cheap-TMA upside case

AdsGram published a 2026 case where an NFT trading Telegram channel reportedly acquired ~11,400 subscribers from a $1,000 campaign:

> approximately **$0.09 per subscriber**

Most traffic came from Telegram Mini Apps.

This is the kind of CAC that could make a media-channel business attractive.

But this is a provider-published case and subscriber quality/long-term retention must be independently tested.

---

# 36. UIORI's paid-growth stoplight

Until real channel revenue exists:

## Green

**≤ $0.15 per 30-day retained subscriber**

Scale cautiously.

## Yellow

**$0.15–$0.30 retained subscriber**

Only scale channels showing:
- strong 24-hour views;
- high retention;
- advertiser inquiries;
- cross-channel referral value.

## Red

**> $0.30 retained subscriber**

Do not mass-scale purely for subscriber count.

At roughly $1 per subscriber, official paid acquisition is very difficult to repay through $3–$25 sponsored posts.

The threshold can be revised upward only after actual UIORI advertiser LTV proves it.

---

# 37. What does 100,000 real network subscribers cost?

Assume ten channels average 10K retained subscribers = **100K total retained subscribers**.

| Retained acquisition cost | Approx. acquisition spend |
|---:|---:|
| **$0.15** | **$15,000** |
| **$0.35** | **$35,000** |
| **$1.00** | **$100,000** |

This is why subscriber count must never become the goal.

Cross-promotion, organic search, forwards, Telegram Similar Channels, direct placements and low-cost TMA traffic need to reduce blended CAC.

---

# 38. What can ten owned channels realistically earn?

Use real Telega channels as anchors rather than fantasy CPMs.

## Current examples

### Crypto News

~23.6K subscribers  
~3.5K average views  
~43 ad placements/month  
1/24 price ~$10.10

Simple 1/24 list-price × placement-count illustration:

> **~$434/month**

### Crypto Scalp Signals

~28.8K subscribers  
~4.2K average views  
~14 placements/month  
1/24 ~$24

Illustration:

> **~$336/month**

### CRYPTO HUB — Kenya

~12.3K subscribers  
~1K average views  
~42 placements/month  
1/24 ~$3

Illustration:

> **~$126/month**

### Crypto News — smaller channel

~9.7K subscribers  
~1.2K average views  
~28 placements/month  
1/24 ~$3.60

Illustration:

> **~$101/month**

Actual revenue can differ because channels sell different formats, discounts and direct deals.

But these examples establish an important order of magnitude.

## Ten-channel network

If ten UIORI-owned channels eventually perform roughly like the current 10K–30K Telega examples:

> **approximately $1,000–$4,000+ gross/month from direct native placements is plausible as a mature range, not a forecast.**

Some channels may make almost nothing.

One unusually strong channel can outperform several weak ones.

Direct UIORI sales also avoid Telega's 12.5% channel-owner commission.

---

# 39. The uncomfortable paid-growth calculation

Suppose UIORI eventually has ten 10K–30K channels and produces $2,000/month of direct placement revenue.

### If 100K retained subscribers cost $15K to acquire

Simple acquisition payback:

> **~7.5 months**

before operating costs.

### If they cost $35K

> **~17.5 months**

### If they cost $100K

> **~50 months**

This is why **Official Telegram Ads is a test tool, not automatically our mass-growth engine**.

The owned channels become attractive if:

- blended retained CAC is very low;
- organic/cross-promotion becomes meaningful;
- direct advertiser fill improves;
- advertisers buy multi-channel packages;
- and UIORI Partners eventually adds marketplace commission without UIORI paying to acquire every partner's audience.

---

# 40. Multi-channel packages are one of UIORI's advantages

Ten channels create products a single channel cannot sell.

Examples:

## Crypto App Launch — Global

- Crypto Airdrops & Apps
- TON Mini Apps & Bots
- Crypto Tools & AI

One advertiser.
One payment.
Three audiences.

## Emerging Markets Launch

- Crypto India
- Airdrop Indonesia
- Nigeria Crypto
- Kenya Crypto

One advertiser can buy regional distribution from one marketplace.

## Awareness Pack

- Crypto News & Alerts
- Crypto Memes & News
- Crypto Wallets & Stablecoins

This improves average order value and gives UIORI a reason to exist before external partners arrive.

---

# 41. Can UIORI actually compete with Telega, TeleTarget, PAYchat, Trigram and Pomogach?

## At 10 channels?

**No — not as a broad marketplace.**

Ten channels cannot compete with:

- Telega: ~7,700 channels;
- TeleTarget: 6,000+;
- PAYchat: ~2,382;
- large Pomogach inventory.

Pretending otherwise would be dishonest.

But UIORI **can compete for a specific advertiser's campaign**.

Example:

> "I need real crypto-app users in India, Indonesia, Nigeria and Kenya."

If UIORI has ten focused channels with:
- clean metrics;
- real views;
- fast booking;
- crypto checkout;
- delivery protection;
- good prices;

the advertiser does not care that UIORI lacks 7,000 cooking, sports and astrology channels.

That is the entry wedge.

---

# 42. Trigram proves small marketplaces can enter

This is a strategically important current fact.

Trigram currently publicly shows only about **161 channels** in its catalog.

Yet it already operates as a real Telegram advertising marketplace with:

- booking;
- USDT;
- escrow-style settlement;
- delivery verification;
- refunds;
- statistics;
- channel-owner onboarding.

Therefore:

> **7,000 channels is not the minimum viable marketplace size.**

The real milestones look more like:

### 10 owned channels

UIORI is a specialist media network + marketplace shell.

### 50–100 verified channels

UIORI becomes a credible specialist exchange.

### 250–500 channels

UIORI can offer meaningful discovery within selected niches/regions.

### 1,000+ quality channels

UIORI begins competing materially with larger exchanges for a wider share of buyer budgets.

The numbers are strategic thresholds, not guarantees.

---

# 43. Partner-marketplace economics

Owned channels make full placement revenue.

Partner channels create scalable marketplace fee revenue.

Assume a future **10% UIORI marketplace commission** only as a sensitivity example — not a final fee decision.

| Partner channels | Avg orders/channel/month | Avg placement | Monthly GMV | UIORI 10% fee |
|---:|---:|---:|---:|---:|
| 50 | 4 | $15 | $3,000 | **$300** |
| 100 | 5 | $15 | $7,500 | **$750** |
| 250 | 6 | $20 | $30,000 | **$3,000** |
| 500 | 6 | $20 | $60,000 | **$6,000** |
| 1,000 | 8 | $25 | $200,000 | **$20,000** |

These are **scenario mathematics**, not forecasts.

They show why the ten owned channels are not the end business.

The larger business is marketplace GMV.

---

# 44. A realistic UIORI path

## Stage A — 0 to 3 months

Goal:
- launch/seed 10 channel brands;
- actively test 3;
- no fake growth;
- first channels cross 1K genuine subscribers;
- collect view/retention data;
- first direct advertiser inquiry.

Suggested marketing test budget:

> **$500–$1,000 total first**, not $10K.

Stop bad acquisition sources immediately.

## Stage B — 3 to 6 months

Only if CAC/retention work:

- scale winners;
- use cross-promotion;
- begin multi-channel packages;
- first paid placements;
- UIORI marketplace frontend opens with owned inventory.

Possible outcome range:
- weak: almost no advertiser revenue;
- promising: first $100–$500/month;
- strong outlier: higher.

Do not force a revenue forecast before the channels have real views.

## Stage C — 6 to 12 months

If several owned channels have repeat advertiser demand:

- recruit first external channel partners;
- target 50–100 high-quality channels;
- prioritize crypto/tech/emerging-market inventory;
- introduce marketplace fee.

At this stage UIORI starts becoming a marketplace rather than merely a media network.

## Stage D — 12–24 months

If advertiser GMV is compounding:

- 250–500+ verified channels;
- channel-owner referral loop;
- automated Telegram bot scheduling;
- stronger recommendation/Smart Match;
- regional bundles;
- repeat advertiser accounts;
- partner reputation.

This is where UIORI can become a genuine specialist competitor.

---

# 45. Will Telegram Ads eat UIORI?

**No evidence suggests native-post marketplaces disappear because Official Telegram Ads exists.**

They solve different jobs.

## Telegram Ads

- CPM auction;
- up to 160 characters;
- button/link;
- highly scalable;
- official Telegram inventory;
- destination in the self-serve flow is Telegram-native;
- ideal for performance/reach.

## UIORI / Telega-style native posts

- full channel post;
- richer creative;
- images/video/buttons/long copy depending placement;
- stays inside the feed for a negotiated period;
- channel context/voice;
- fixed known placement price;
- bundles across specific publishers;
- direct advertiser-to-publisher marketplace economics.

The fact that Telega, TeleTarget, PAYchat and Trigram all continue operating alongside Official Telegram Ads is practical evidence that advertisers buy both products.

Telegram Ads is therefore:

> **competitor + acquisition tool + proof that Telegram advertising demand exists.**

UIORI can even use one advertising system to acquire audience that it later monetizes through another.

---

# 46. Does UIORI have a real spot?

## Yes — but not by attacking Telega head-on.

The weak positioning would be:

> "We are Telega but with only 10 channels."

That loses immediately.

The stronger positioning is:

> **The fastest, cleanest marketplace for verified Telegram crypto reach in emerging markets.**

Initial wedge:

- crypto/Web3;
- Telegram-native apps;
- India;
- Indonesia;
- Nigeria;
- Kenya;
- real views;
- simple crypto funding;
- transparent delivery;
- stronger quality control;
- selected rather than bloated inventory.

Then expand.

The large competitors' channel count is a **moat**, but it also creates:

- choice overload;
- inconsistent inventory quality;
- dead/weak listings;
- slower discovery.

UIORI should start curated.

---

# 47. V32 prediction

Based on the current market evidence:

### Can the ten channels themselves become a real small business?

**Yes, plausibly.**

At mature 10K–30K real audiences, current competitor economics indicate a ten-channel network could plausibly produce low-thousands/month in sponsored-post gross revenue if advertiser fill exists.

### Can ten channels make UIORI a Telega-sized competitor?

**No.**

### Can ten channels create the proof needed to open UIORI Partners?

**Yes. That is their real strategic value.**

### Can UIORI later compete?

**Yes, as a specialist marketplace first.**

The clearest path is:

> 10 owned channels → repeat advertisers → 50–100 partner channels → 250–500 curated channels → broader marketplace.

### What would make the thesis fail?

Reject or radically change the model if:

- retained subscriber CAC remains above the economic value of the audience;
- real post reach is poor;
- advertisers do not repeat;
- direct placements do not generate meaningful clicks/conversions;
- channel-partner recruitment is too expensive;
- payment/regulatory friction blocks normal advertiser use.

---

# 48. V32 decisions

1. **Ten-channel network selected.**
2. **Four regional channels selected: India, Indonesia, Nigeria, Kenya.**
3. Ethiopia remains first regional expansion candidate after the initial 10.
4. Do not split paid acquisition across all ten.
5. First paid-growth tests: Crypto Airdrops & Apps, Crypto News & Alerts, Crypto India.
6. Official Telegram Ads is a test source, not assumed mass-growth engine.
7. Paid growth should target very low retained CAC until real advertiser LTV exists.
8. Ten channels do not compete with Telega on breadth; they compete for a narrow crypto/emerging-market buyer job.
9. The long-term business is partner-channel GMV/commission, not owning thousands of channels ourselves.
10. No channel has been created or reserved yet.

---

# 49. Next task — V33

Now that the ten channels are selected, the next task should be:

> **Design the content and automation engine for this 10-channel network.**

V33 should define:

- source whitelist;
- which channels can share a source;
- how one news item becomes different posts for different channel audiences;
- posting cadence per channel;
- meme/original-content workflow;
- airdrop verification;
- KYC/deposit/risk labels;
- duplicate prevention;
- bot publishing;
- human approval rules;
- sponsored-post review;
- language/localization QA for Indonesia;
- how many hours/day the network should require from the founder.

Only after V33 should the actual Telegram channels be created and seeded.

---

# V32 current external sources

Telegram / market mechanics:
- https://ads.telegram.org/getting-started/
- https://ads.telegram.org/guidelines
- https://telegram.org/blog/monetization-for-channels
- https://telega.io/catalog
- https://telega.io/catalog/cryptocurrencies
- https://telega.io/faq
- https://telega.io/webmaster
- https://teletarget.com/en/
- https://trigram.site/
- https://paychatads.com/

Channel/niche evidence:
- https://t.me/s/airdropfind
- https://t.me/s/airdrop_alert_dot_com
- https://t.me/s/airdrops_io
- https://t.me/s/airdropsultanindonesia
- https://t.me/s/anakairdropindonesia
- https://t.me/s/findminiapp
- https://t.me/s/crypto_memes
- https://t.me/s/crypto_pulse_nigeria
- https://tgmarket.io/countries/in/airdrops
- https://tgmarket.io/countries/in/cryptocurrency
- https://tgmarket.io/countries/id/airdrops
- https://tgmarket.io/countries/id/cryptocurrency
- https://tgmarket.io/countries/ng/cryptocurrency

Economics / paid acquisition evidence used cautiously:
- https://adsly.pro/guides/crypto-telegram-ads-benchmarks-2026/
- https://adsly.pro/guides/grow-crypto-signals-channel-telegram-ads/
- https://telegram.agency/en/telegram-advertising-case/
- https://t.me/s/adsgram_ai
- https://zevaro.org/en/benchmarks

**Research boundary:** V32 made no GitHub, Supabase, Telegram, advertising, payment or production changes.

---

# V33 — Content and automation engine for the 10-channel network

## 50. Operating principle

The ten channels must **not** become ten separate jobs.

UIORI should operate one central editorial engine:

> **discover once → verify once → store once → route to the right channels → rewrite for each audience → publish → measure**

The system should maximize reuse of verified facts while avoiding duplicated feeds.

Example:

A new TON Mini App launches a legitimate reward campaign.

One verified source item can become:

- **Crypto Airdrops & Apps:** opportunity format;
- **TON Mini Apps & Bots:** product-review format;
- **Crypto News & Alerts:** only if the launch is materially newsworthy;
- **Crypto India:** India availability / restrictions;
- **Airdrop Indonesia:** Bahasa Indonesia localized opportunity;
- **Nigeria Crypto:** payment/KYC/availability angle if relevant.

The underlying facts stay identical.

The **reason for the post changes by channel**.

This is the network's main operational leverage.

---

# 51. Source hierarchy

UIORI should not treat every crypto website, Telegram post or X account as equal.

## Tier A — primary / official sources

Highest trust.

Examples:

- Telegram official blog / documentation;
- TON official channels, blog and ecosystem announcements;
- project official website/blog/documentation;
- exchange official announcement centers;
- regulator/security-agency releases;
- blockchain foundations;
- official wallet/app release notes;
- official GitHub/release pages for technical products.

For important product facts, this tier should be the preferred source.

## Tier B — established independent reporting

Useful for discovery, context and breaking-news confirmation.

Examples:

- established crypto/finance publications;
- reputable mainstream financial press;
- specialist security researchers;
- major on-chain/data research firms.

A market-moving claim should ideally be linked back to the original filing, project statement, regulator notice or transaction evidence when available.

## Tier C — opportunity/discovery platforms

Examples:

- Galxe / Gravity ecosystem quests;
- Layer3;
- Zealy;
- reputable launch/testnet/quest platforms;
- app directories;
- Telegram Mini App discovery pages.

These are **discovery sources**, not automatic approval.

A quest appearing on a platform does not mean UIORI should call the associated token/project safe or valuable.

## Tier D — community / competitor discovery

Examples:

- competitor Telegram channels;
- X posts;
- Reddit/community discussions;
- user submissions.

Tier D can tell UIORI:

> “something may be happening.”

It should not be the sole factual source for a financial/security/scam claim.

---

# 52. Central content record

Every discovered story/opportunity should become one internal `content_item` conceptually containing:

- unique internal ID;
- canonical source URL;
- source tier;
- discovered_at;
- published_at/source timestamp;
- project/entity name;
- chain/ecosystem;
- topic tags;
- countries/regions;
- language;
- title/fact summary;
- official source links;
- opportunity deadline;
- KYC status;
- deposit requirement;
- gas/fee requirement;
- reward type;
- security risk flags;
- sponsored / organic;
- verification status;
- last checked timestamp.

This record becomes the truth layer.

Channel posts are **variants of the record**, not independent AI inventions.

---

# 53. Deduplication

Crypto news repeats everywhere.

UIORI should prevent the same story from being posted repeatedly because five sources rewrote it.

Deduplication order:

1. canonical URL match;
2. same project/entity + event type;
3. normalized headline similarity;
4. semantic similarity;
5. human merge when ambiguous.

One event = one central record.

A materially new development creates a new record.

Example:

- “Project X announces airdrop” = record A.
- “Project X extends deadline” = record B.
- five websites repeating the original announcement = still record A.

---

# 54. Routing rules

Each content item receives a **channel eligibility score**.

Example:

### New TON Mini App

Eligible:
- TON Mini Apps & Bots — very high
- Crypto Airdrops & Apps — high if reward/opportunity exists
- Crypto Tools & AI — medium if it is a useful utility
- Crypto News & Alerts — low unless significant
- regional channels — only where availability/audience is relevant

### Major exchange hack

Eligible:
- Crypto News & Alerts — very high
- Crypto Wallets & Stablecoins — very high
- regional channels — high if locally relevant
- Crypto Memes & News — maybe later, never before the safety information

### Funny Bitcoin volatility event

Eligible:
- Crypto Memes & News — very high
- Crypto News & Alerts — only if actual market news exists

This prevents every event from appearing everywhere.

---

# 55. Post templates

## A. Breaking-news template

**Headline**

One-sentence fact.

**Why it matters**
- point;
- point.

**Source:** original source.

Do not add price predictions unless the source itself is being reported and clearly attributed.

---

## B. Airdrop/opportunity template

**[Project / opportunity]**

**What it is:** one sentence.

**Cost:** Free / gas required / deposit required  
**KYC:** Yes / No / Unknown  
**Region:** Global / restricted countries  
**Reward:** token / points / NFT / unknown  
**Deadline:** date or Unknown  
**Risk:** short factual note

**Official link:** source

If token value is unknown:

> **Future token/reward value is not guaranteed.**

This should become a recognizable UIORI editorial format.

---

## C. App/tool template

**What it does**

**Useful for**

**Cost / deposit**

**KYC**

**Networks / regions**

**What we noticed**

**Official link**

No fake “10/10” score simply because a project wants promotion.

---

## D. Security/scam alert

**Alert**

- affected product/project;
- what is confirmed;
- what users should avoid/do;
- official/security source;
- timestamp.

Do not publish “SCAM” based on rumors.

Use:

> **Warning / Unverified / Suspicious / Confirmed incident**

depending on the evidence.

---

## E. Meme/community template

- one original or properly licensed/created visual;
- one short caption;
- optional poll;
- no disguised sponsored token promotion.

Do not copy watermarked competitor memes.

---

## F. Regional template

Same underlying fact, but answer:

- is it available in this country?
- local KYC/payment implications;
- local currency/payment angle where useful;
- local language where appropriate;
- why this user should care.

A regional channel must not simply mirror the global feed with the country name added.

---

# 56. Posting cadence

V33 rejects fixed quotas that force low-quality posts.

Use **target ranges**, with event-driven flexibility.

| Channel | Initial normal target |
|---|---:|
| Crypto Airdrops & Apps | 3–5/day |
| Crypto News & Alerts | 5–8/day |
| TON Mini Apps & Bots | 2–4/day |
| Crypto Tools & AI | 2–3/day |
| Crypto Memes & News | 2–4/day |
| Crypto Wallets & Stablecoins | 2–3/day |
| Crypto India | 2–4/day |
| Airdrop Indonesia | 2–4/day |
| Nigeria Crypto | 2–4/day |
| Kenya Crypto | 2–3/day |

Typical network total:

> **24–42 posts/day**

That sounds large only if every post is produced manually.

The same verified source can generate several relevant variants.

Do not fill the quota when nothing useful happened.

---

# 57. Seed-content plan

Before meaningful acquisition, each channel should contain enough history that a visitor understands the product immediately.

Target:

> **20–30 seed posts per channel**

Do not publish 30 posts in one hour.

Seed over several days with normal-looking spacing.

Each channel's first 20–30 should demonstrate its mix.

Example — Crypto Airdrops & Apps:

- 8 current opportunities;
- 4 app/tool reviews;
- 3 scam/risk explainers;
- 3 short ecosystem news items;
- 2 evergreen “how we label opportunities” posts;
- 2 polls/community posts;
- remaining posts from live events.

---

# 58. Automation architecture

## Stage 1 — ingest

Workers/watchers inspect approved sources.

Possible methods:

- RSS;
- official APIs;
- page monitors;
- official announcement pages;
- manual submission queue.

## Stage 2 — normalize

Extract:

- title;
- entity;
- date;
- links;
- key facts;
- opportunity fields;
- geo;
- tags.

## Stage 3 — deduplicate

Match against existing content records.

## Stage 4 — verify

Apply source-tier rules and sensitive-content checks.

## Stage 5 — route

Assign eligible channels and priority.

## Stage 6 — draft

Generate a channel-specific variant from the verified structured facts.

The drafting system should be prohibited from inventing:

- KYC status;
- reward value;
- deadline;
- supported country;
- deposit requirement;
- price;
- token listing;
- partnership;
- hack/scam allegation.

Unknown fields remain **Unknown**.

## Stage 7 — approval

Low-risk or sensitive according to the rules below.

## Stage 8 — schedule/publish

A Telegram bot can post to a channel when it is an administrator with `can_post_messages`.

For the initial system, use UIORI's backend scheduler to send the post at the due time.

Do not depend on a desktop browser remaining open.

## Stage 9 — measurement

Store:
- message ID;
- publish time;
- 1h views;
- 6h views;
- 24h views;
- 72h views when relevant;
- forwards;
- reactions where available;
- tracked-link clicks;
- subscriber change around the post.

This dataset later powers the marketplace.

---

# 59. Human-review rules

## Phase A — first 2 weeks

**Every post gets human approval.**

Reason:

For the first **14 days**, UIORI learns whether the source routing/drafting system is reliable before giving low-risk workflows publishing authority. After day 14, proven low-risk formats may move to automation; sensitive categories remain human-approved.

## Phase B — proven low-risk automation

Auto-publish can later be allowed only for highly deterministic items such as:

- official product release notes;
- clearly sourced service/status notices;
- simple official ecosystem announcements;
- pre-approved recurring data formats;
- memes/polls prepared by UIORI.

## Always human-approved

- sponsored posts;
- airdrops/reward campaigns;
- deposit-required opportunities;
- KYC-sensitive claims;
- scams/security incidents;
- hacks/exploits;
- legal/regulatory claims;
- price/market claims that could be interpreted as advice;
- translated financial claims;
- accusations about a person/company;
- anything where sources disagree.

No “100% autonomous crypto newsroom.”

---

# 60. Airdrop verification standard

Before UIORI publishes an opportunity as legitimate enough to feature:

### Required

1. official project/domain exists;
2. opportunity is visible from an official project source or trusted quest platform;
3. destination link matches the official project;
4. wallet-connect domain is checked;
5. cost/deposit requirements are recorded;
6. KYC status is recorded as Yes / No / Unknown;
7. reward type is clear or Unknown;
8. deadline is verified or Unknown;
9. no guaranteed future value claim;
10. no requirement to pay an “activation/mining/withdrawal” fee disguised as free earning.

### Higher-risk flags

- new domain;
- anonymous project;
- wallet-draining permissions;
- mandatory deposit;
- referral gate to withdraw;
- seed phrase request;
- private-key request;
- guaranteed APR/profit;
- unverifiable token;
- copied website/impersonation;
- suspicious contract approvals.

A high-risk flag means **manual rejection or warning**, not automatic publication.

---

# 61. Sponsored-post moderation

UIORI's own channels should create the advertiser policy before taking the first payment.

Reject:

- malware/phishing;
- wallet-drainer links;
- seed/private-key requests;
- fake giveaways;
- guaranteed investment returns;
- pump-and-dump campaigns;
- impersonation;
- misleading “official” claims;
- illegal products/services;
- casino/gambling as UIORI's core inventory strategy;
- deceptive deposit-to-earn schemes;
- fake testimonials;
- hidden subscription/fees.

Sponsored posts should be visibly labeled:

> **Sponsored**

The label is a trust feature, not a weakness.

---

# 62. Ad load

Do not destroy reach by monetizing too early.

Initial internal rule:

> **aim for no more than roughly 1 sponsored placement per 8–10 useful organic posts**

This is a starting operational ceiling, not a universal Telegram law.

If audience retention declines, reduce ad density.

The network's long-term value is the audience.

---

# 63. Meme workflow

Crypto Memes & News needs originality.

Preferred sources:

1. original UIORI-created concepts;
2. properly licensed/public-domain assets where applicable;
3. simple text/chart humor produced internally;
4. community submissions with permission.

Avoid:

- removing another channel's watermark;
- reposting copyrighted art as if UIORI made it;
- using a meme as disguised token promotion.

Every meme should still serve the audience identity.

---

# 64. Indonesia localization workflow

The Indonesia channel should not be a raw machine-translation mirror.

Workflow:

1. use original source facts;
2. draft natural Bahasa Indonesia;
3. automated back-translation to English;
4. compare all names/numbers/dates/KYC/deposit fields;
5. manual approval for sensitive posts;
6. eventually use a native Indonesian reviewer/moderator once the channel justifies the cost.

For early low-risk content, keep language simple and source-linked.

---

# 65. Founder workload

## First month

Expect:

> **roughly 3–4 hours/day**

because the process itself is being trained.

Work:
- approve posts;
- reject bad sources;
- refine routing;
- create memes;
- check localization;
- monitor channel behavior.

## After stabilization

Target:

> **roughly 1.5–2.5 hours/day**

for the ten-channel network, excluding major breaking-news days and advertiser support.

The automation should perform the repetitive work.

The founder controls:
- quality;
- trust;
- commercial approvals;
- strategic content.

If the network still requires 6–8 founder hours/day after stabilization, the system is not working.

---

# 66. Metrics that V33 must start collecting before ads

Per channel:

- subscribers;
- daily net subscriber growth;
- 1h post views;
- 6h views;
- 24h views;
- 72h views;
- median 24h views;
- lower-quartile (P25) 24h/72h views;
- view/subscriber ratio;
- forwards;
- reactions;
- tracked-link clicks;
- post category;
- source;
- publication time;
- sponsor/organic status;
- unsubscribe/change after each post.

Why P25 matters:

The **median** tells UIORI typical reach.

The **lower quartile** is more useful when later designing a reach guarantee because it gives a conservative distribution estimate.

---

# 67. Main V33 implementation decision

Do not build ten bots.

Use:

> **one UIORI editorial backend + one publishing bot with admin access to the ten channels**

with per-channel routing/configuration.

Possible conceptual data layer later:

- `content_sources`
- `content_items`
- `content_variants`
- `publishing_queue`
- `published_posts`
- `post_metrics`
- `sponsor_reviews`

This belongs to the future marketplace/backend implementation tasks.

No backend work is performed in V33.

---

# Side question — how UIORI becomes better than Telega and wins advertisers

## 68. The strategic answer

UIORI cannot win by saying:

> “We also have Telegram channels.”

Telega has thousands.

UIORI must change **what the advertiser is buying**.

Most current channel marketplaces fundamentally sell:

> **time-based placement**

Examples:

- 1 hour top / 24 hours feed;
- 2/48;
- 3/72;
- 30 days;
- native post.

Telega guarantees that the agreed placement happens, but explicitly does **not** guarantee leads/sales. PAYchat guarantees 24-hour placement and explicitly says views/clicks are **not guaranteed**.

That creates a real differentiation opportunity.

---

# 69. The founder's idea — pay for views instead of time

The concept is strong.

Instead of:

> **$15 — 1/24**

UIORI could eventually sell:

> **$15 — 2,000 Telegram-reported post views guaranteed**

The ad remains live until:

- the contracted view floor is reached;
- or a maximum delivery window expires.

This changes advertiser psychology from:

> “I paid for 24 hours and hope people saw it.”

to:

> **“I bought a minimum amount of reach.”**

That is substantially easier to understand.

---

# 70. Technical feasibility

Telegram channel posts contain a view counter.

Telegram's MTProto API exposes message view counts through `messages.getMessagesViews`.

Telegram also sends channel-message view updates.

Important limitation:

> `messages.getMessagesViews` is a **user API method**, not a standard Bot API method.

Therefore for owned public channels UIORI has several possible measurement paths:

1. read the public Telegram post page / public channel page, similar to analytics tools such as Trigram;
2. use UIORI-controlled authenticated Telegram client infrastructure with appropriate admin/user access;
3. store platform/channel analytics snapshots.

The publishing bot itself can post as channel admin, but guaranteed-view monitoring should be designed as a separate measurement service.

For the first ten public UIORI-owned channels, this is technically practical.

Partner channels later require stricter verification.

---

# 71. Do not sell “unique humans”

The safe wording should be:

> **Telegram-reported post views**

not:

> “2,000 verified unique humans.”

Telegram exposes a channel-post view counter, but UIORI should not overstate what that counter proves.

Clicks can be measured separately through UIORI tracking links.

Sales/conversions should never be guaranteed.

---

# 72. Better version of the founder's product

Do **not** make the post stay forever if a weak channel never reaches the target.

Use:

## UIORI Reach Guarantee

Example:

> **2,000 Views Guarantee — $18**

Terms:

- minimum live period: 6 hours;
- target: 2,000 Telegram-reported views;
- maximum delivery period: 72 hours;
- once minimum hold + view target are both reached, the post may be removed;
- small natural overdelivery is free;
- if target is not reached by 72 hours:
  1. extend once; or
  2. deliver a make-good on another eligible UIORI channel; or
  3. return proportional credit/refund.

This protects both sides.

The advertiser buys certainty.

UIORI avoids an indefinite ad occupying a channel.

---

# 73. The guarantee must be conservative

Never guarantee the channel's median reach.

Example:

Last 30 organic posts:

- median 72h views = 2,200;
- P25 72h views = 1,500.

Do not guarantee 2,200.

A possible starting formula:

> **safe guaranteed reach = 65–75% of P25 recent organic reach**

If P25 = 1,500:

UIORI might initially guarantee:

> **1,000 views**

This leaves a delivery buffer.

The guarantee can rise when the channel proves stable.

---

# 74. Price the guarantee like insurance

A guaranteed-view product should **not** automatically be cheaper than 1/24.

UIORI is taking underdelivery risk.

Example:

Standard:
> 1/24 — $12

Reach-backed:
> 1,000 guaranteed views — $15

The advertiser pays slightly more for certainty.

That can still be psychologically more attractive than a cheaper uncertain placement.

---

# 75. The stronger product — Network Reach Packs

This is more defensible than a single-channel view guarantee.

Advertiser chooses:

> **10,000 Crypto App Views — India + Indonesia — $X**

UIORI decides how to deliver the reach across eligible owned channels.

If one channel underperforms:

- another channel can make up the balance.

That turns the ten-channel network into a **reach pool**.

This is something a single channel cannot offer.

Future partner inventory makes it even stronger.

---

# 76. Potential UIORI advertising products

## Product A — Standard Placement

Traditional benchmark.

> 1/24, 2/48, etc.

Why keep it?

Advertisers already understand it.

## Product B — Reach Guarantee

> Pay for a minimum Telegram-reported view floor.

This is the flagship differentiator.

## Product C — Regional Reach Pack

Example:

> **20K Crypto Views — India + Indonesia + Nigeria + Kenya**

One order.

## Product D — App Launch Burst

Example:

- Crypto Airdrops & Apps;
- TON Mini Apps & Bots;
- Crypto Tools & AI.

Published within a defined launch window.

## Product E — Awareness + Click Tracking

Fixed placement/reach with tracked CTA.

UIORI reports:

- views;
- clicks;
- CTR.

Clicks are measured, not guaranteed.

## Product F — Make-Good Protection

If contracted reach materially underdelivers:

> UIORI adds free inventory until the agreed floor is satisfied or credits the shortfall.

This can become a major trust signal.

---

# 77. Why this can be stronger than Telega

Telega gives the advertiser powerful inventory choice and historical metrics.

UIORI can add:

> **outcome-shaped purchasing**

Instead of forcing the advertiser to understand:
- ERR;
- 1/24;
- dozens of channels;
- estimated CPM;

UIORI can ask:

> **Who do you want to reach?**

Then:

> **How many views do you want?**

Then show:

> **Guaranteed reach + channels + total price.**

This reduces decision friction.

---

# 78. The real UIORI moat should be five things

## 1. Reach-backed buying

Stop selling only time.

Sell a conservative view floor.

## 2. Curated quality

Do not accept every Telegram channel merely to inflate catalog size.

A partner channel should pass:
- real reach;
- stable historical views;
- acceptable growth pattern;
- manageable ad load;
- ownership verification;
- delivery reliability.

## 3. Emerging-market crypto specialization

Own the initial corridor:

- India;
- Indonesia;
- Nigeria;
- Kenya;
- global crypto app/TON inventory.

## 4. Protected delivery

No valid delivery → make-good / credit / refund according to clear rules.

## 5. Better data

Show the advertiser:

- median 24h views;
- P25 views;
- 1h/6h/24h view curve;
- recent growth;
- ad load;
- completed placement rate;
- repeat advertiser rate;
- tracked clicks where available.

This is more useful than subscriber count alone.

---

# 79. How to win existing marketplace customers

The goal is not unethical “stealing.”

It is **switching**.

A Telega advertiser switches when the expected value of UIORI becomes obviously better.

## Strategy 1 — The switching offer

For early owned inventory:

> **Try UIORI Reach Guarantee — if we miss the contracted reach, we make it good.**

This attacks the incumbent's uncertainty.

Do not subsidize endlessly.

Use owned-channel inventory where marginal delivery cost is low.

---

## Strategy 2 — Founding Advertiser Program

First 50–100 real advertisers could receive:

- no advertiser platform fee;
- priority booking;
- small extra-reach bonus;
- early access to regional bundles;
- locked founder-tier benefits for a defined period.

Do not promise permanent unsustainable discounts.

---

## Strategy 3 — Give advertisers a free tool

Trigram already demonstrates the power of a free analytics tool with Trigram Lens.

UIORI could eventually offer a simple:

> **Telegram Ad Value Check**

Advertiser pastes `@channel`.

UIORI returns:
- subscribers;
- recent average/median views;
- ERR;
- estimated CPM at entered price;
- recent growth;
- likely value band;
- suspicious/low-reach warnings where defensible.

CTA:

> **Find verified channels with better value on UIORI.**

This creates top-of-funnel traffic without immediately asking for money.

---

## Strategy 4 — Competitor-intent search

Build useful public pages such as:

- Telega alternative for crypto advertisers;
- Telegram ad marketplace for India;
- Telegram advertising in Indonesia;
- Telegram crypto ads pricing;
- Telegram channel ads vs Official Telegram Ads;
- Telegram sponsored post CPM calculator.

The pages must be truthful comparisons, not fake attack pages.

This catches advertisers **while they are already shopping**.

---

## Strategy 5 — Owned-channel distribution

Every owned channel can have a tasteful advertiser CTA:

> **Advertise to this audience → UIORI**

This is one of UIORI's strongest advantages.

The ten channels are not only inventory.

They are **ten advertiser-acquisition funnels**.

---

## Strategy 6 — Publish real campaign proof

For completed campaigns, with advertiser permission:

- spend;
- target;
- delivered views;
- clicks;
- CPM/eCPM;
- delivery time;
- channels used.

A transparent case study can beat generic “best platform” marketing.

---

## Strategy 7 — Agency/referral layer later

Telega currently offers referral commissions to advertisers/channel owners.

UIORI should eventually have its own partner system, but it should be designed around contribution to profitable GMV.

Possible later structure:

- advertiser referral credit;
- agency volume rebate;
- channel-owner referral reward.

Do not launch this before unit economics are known.

---

# 80. What advertisers actually want

The marketplace research converges on six things:

1. **relevant audience**
2. **real views**
3. **fair price / CPM**
4. **delivery certainty**
5. **easy workflow**
6. **measurable result**

Subscriber count is not the real product.

The product is:

> **qualified attention with low operational risk.**

UIORI should build around that sentence.

---

# 81. Why UIORI should not compete mainly on price

A race to the bottom attracts:

- poor advertisers;
- spam;
- weak publishers;
- thin margins.

UIORI can be **cheaper in effective CPM** while charging a higher sticker price if it guarantees useful reach.

Example:

Marketplace A:
- $10;
- expected 600–1,500 views;
- no view floor.

UIORI:
- $15;
- 1,000-view floor;
- make-good if underdelivered.

Many serious advertisers may prefer the second offer because the risk is clearer.

---

# 82. Anti-fraud issue with view guarantees

A guaranteed-view marketplace creates an incentive for partner channels to inflate views.

Therefore the feature should launch:

> **first on UIORI-owned channels only.**

When UIORI Partners opens, view guarantees should be limited to channels that pass a stricter quality threshold.

Potential integrity signals:

- subscriber/view history;
- sudden view spikes;
- view-time curve;
- forwards;
- reaction pattern;
- acquisition history where known;
- repeated sponsored-post behavior;
- advertiser click quality;
- partner delivery history.

If a partner's views look manipulated, UIORI should not sell a guaranteed-reach product on that inventory.

---

# 83. “Pay until X views then delete” — final verdict

### The raw idea

**Good.**

### The exact implementation

Improve it to:

> **6-hour minimum hold + guaranteed view floor + 72-hour maximum delivery window + make-good/refund protection**

rather than:

> “post stays forever until it reaches X.”

### Why

It gives the advertiser certainty without allowing one weak ad to occupy the feed indefinitely.

### Proposed public phrase

> **Buy reach, not time.**

Possible supporting line:

> **Choose a view target. We keep the sponsored post live until the agreed reach is delivered — with clear delivery limits and make-good protection.**

This is strong enough to test as a real UIORI differentiator.

Do not make it a permanent promise until the first owned channels provide enough historical data to price it safely.

---

# 84. V33 advertiser-conquest stack

The strongest UIORI combination now becomes:

> **Telega shopping experience**
> + **Trigram protection**
> + **TeleTarget speed**
> + **PAYchat simplicity**
> + **UIORI Reach Guarantee**

That final element is the piece that belongs to us.

Potential marketplace positioning later:

> **Telegram ads with real reach behind the price.**

or

> **Buy reach, not follower counts.**

The brand-level hero from V31 can remain:

> **Advertise on Telegram channels people actually read.**

The reach-guarantee hook belongs in the product/marketplace sections.

---

# 85. V33 decisions

1. One editorial engine will operate all ten channels.
2. Facts are stored centrally; channel posts are audience-specific variants.
3. Every post is human-approved initially.
4. Sensitive crypto/airdrop/security/sponsored content is always manually reviewed.
5. Airdrops get standardized cost/KYC/region/reward/risk labels.
6. Normal target output is roughly 24–42 posts/day across the whole network, not per channel.
7. Target stabilized founder workload is roughly 1.5–2.5 hours/day.
8. Post-level 1h/6h/24h/P25 reach data must be collected from day one.
9. The founder's guaranteed-view concept is accepted as a serious future UIORI differentiator.
10. Launch the guarantee first on UIORI-owned channels.
11. Do not guarantee unique humans, clicks or sales.
12. Preferred model: minimum hold + guaranteed Telegram-reported view floor + maximum window + make-good/credit.
13. The future marketplace should offer both standard time-based placements and reach-backed products.
14. No production changes are made in V33.

---

# 86. Next task — V34

The business roadmap continues normally.

V34 should design the **subscriber acquisition and growth system** for the ten channels:

- exact organic seed routes;
- cross-promotion architecture;
- direct placements in related Telegram channels;
- Official Telegram Ads auction strategy;
- TMA/AdsGram testing;
- separate invite links;
- first test budgets;
- CPJ and 7/30-day retained CPJ;
- which three channels get paid acquisition first;
- stop / scale rules;
- how the ten channels cross-promote without looking spammy;
- how UIORI moves from 0 → 1K → 5K → 10K real subscribers;
- when a channel becomes sellable inventory.

After V34, the planning phase for channel launch should be sufficiently complete to move toward creation/seeding rather than continuing broad strategy indefinitely.

---

# V33 current sources

Marketplace guarantees / advertiser behavior:
- https://telega.io/faq
- https://telega.io/referral
- https://telega.io/hot_orders
- https://teletarget.com/faq/
- https://trigram.site/
- https://trigram.site/en/analytics
- https://paychatads.com/
- https://paychatads.com/faq
- https://paychatads.com/telegram-advertising-prices
- https://paychatads.com/telegram-channel-collaboration

Telegram technical capability:
- https://core.telegram.org/bots/api
- https://core.telegram.org/api/views
- https://core.telegram.org/method/messages.getMessagesViews
- https://core.telegram.org/constructor/updateChannelMessageViews
- https://core.telegram.org/api/scheduled-messages

Opportunity/source examples:
- https://app.galxe.com/
- https://help.galxe.com/en/articles/11123116-how-to-join-galxe-earndrop
- https://www.binance.com/en/support/announcement/
- https://www.binance.com/en/press

Additional market context:
- https://tgmarket.io/research/telegram-ad-prices
- https://adkanal.quzenix.com/

**Research boundary:** V33 made no Telegram channels, bots, GitHub changes, Supabase changes, campaigns, payments or advertiser accounts.
---

# V34 — Subscriber acquisition and growth system

## 87. Objective

V34 answers one operational question:

> **How does UIORI grow the first ten Telegram channels from zero into real, measurable advertising inventory without wasting money on cosmetic subscribers?**

The answer is not one traffic source.

UIORI should use a **layered acquisition system**:

1. organic seed;
2. paid native placements in closely related Telegram channels;
3. AdsGram / Telegram Mini App traffic;
4. Official Telegram Ads;
5. UIORI-network cross-promotion;
6. Telegram's own Similar Channels / organic discovery as the network matures.

Every source gets separate tracking.

The optimization target is:

> **cost per 30-day retained subscriber who continues generating real post views**

not raw joins.

---

## 88. Attribution architecture

Before spending the first dollar, every paid or cross-promotion source must have a unique source identifier.

### Direct placements / external posts

Create a named Telegram invite link for each source.

Examples:

- `TELEGA_AIRDROP_CH1_01`
- `DIRECT_CRYPTO_NEWS_02`
- `XPROMO_NEWS_TO_AIRDROP_W1`
- `FACEBOOK_INDIA_01`
- `ADS_TEST_INDONESIA_01`

Telegram supports multiple invite links, and administrators can obtain information about users joining through a specific invite link.

The UIORI publishing/admin bot can create its own named invite links when it has the appropriate channel admin rights.

### Official Telegram Ads

Use Telegram's native advertiser statistics.

Telegram reports:

- sponsored-message views;
- channel joins / bot starts attributed after viewing the ad.

Do not mix Official Telegram Ads joins into generic invite-link attribution.

### AdsGram

Use its subscriber/conversion tracking and keep each campaign/GEO/channel separate.

### Rule

Never send two acquisition sources through the same tracking link when separate attribution is technically possible.

---

## 89. Subscriber-quality metrics

For each acquisition cohort, record:

- source;
- campaign/placement;
- spend;
- impressions / source-post views where available;
- clicks;
- joins;
- raw CPJ;
- members remaining after 72 hours;
- members remaining after 7 days;
- members remaining after 30 days;
- 7-day retained CPJ;
- 30-day retained CPJ;
- post views generated by that cohort;
- forwards/reactions where measurable;
- tracked advertiser/content clicks later.

AdsGram's current guidance is directionally correct:

> subscriber quality is demonstrated by people **staying and continuing to read**, not by the launch-day subscriber number.

Its recommended first quality check is roughly 3–7 days after a campaign.

UIORI extends this to a 30-day business metric.

---

## 90. Internal acquisition health thresholds

These are **UIORI operating thresholds**, not official Telegram standards.

### Green

> **≤ $0.15 per 30-day retained subscriber**

plus:

- 7-day churn below ~15%;
- median 24h organic post reach at least ~20% of current subscribers;
- no abnormal view spikes;
- new cohort continues reading after the promotion ends.

Scale carefully.

### Yellow

> **$0.15–$0.30 per 30-day retained subscriber**

Scale only if:
- the audience has unusually strong post reach;
- users forward/share;
- advertiser conversion evidence is emerging;
- cross-channel value is high;
- the niche commands higher ad rates.

### Red

> **> $0.30 per retained subscriber**

Do not mass-scale yet.

At roughly $1/subscriber — a level seen in current third-party crypto Telegram Ads benchmarks — owned-channel ad revenue has a difficult payback period.

---

## 91. Stage 0 — create and seed all ten channels

Before paid acquisition:

1. reserve/create the selected public channel identities;
2. add profile image and About text;
3. configure the UIORI publishing bot as admin;
4. create internal tracking structure;
5. seed approximately 20–30 useful posts per channel over several days;
6. complete the V33 source-routing templates;
7. begin collecting organic post-view curves.

Do not advertise an empty channel.

---

## 92. Stage 1 — organic seed

Goal:

> **first ~50–200 relevant subscribers per channel where realistically available**

This is not a vanity target.

It gives the system an initial audience for:
- content feedback;
- view curves;
- notification behavior;
- early Similar Channels signals;
- testing the editorial proposition.

Use only places where the content is relevant:
- existing Telegram communities;
- Facebook crypto/airdrop communities;
- existing founder networks;
- organic forwards;
- useful answers/posts with a channel link where group rules permit;
- mentions from friendly channel owners;
- public web indexing of useful Telegram posts.

Do not:
- spam group chats;
- mass-DM strangers;
- require subscription to unlock unrelated content;
- buy guaranteed subscribers.

---

## 93. Stage 2 — first paid channel-placement tests

This should be the **first serious paid acquisition source**.

Telega itself describes advertising in related Telegram channels as one of the most productive channel-growth methods and warns that forced/low-quality promotion damages channel quality.

### Selection criteria for the source channel

Prioritize:
- same or tightly adjacent topic;
- real recent views;
- reasonable view/subscriber ratio;
- stable view history;
- low/moderate ad density;
- country/language match;
- no obvious bot inflation;
- affordable price;
- audience that would naturally want the destination channel.

Do not buy a channel simply because the placement is $2.

### First three destination channels

1. **Crypto Airdrops & Apps**
2. **Crypto News & Alerts**
3. **Crypto India | Airdrops & Apps**

These test:
- opportunity intent;
- broad news;
- country-specific inventory.

### Initial direct-placement budget

> **$120 total**

Suggested:
- 2 placements for Crypto Airdrops & Apps;
- 2 placements for Crypto News & Alerts;
- 2 placements for Crypto India;
- average target spend roughly $10–$25 per placement.

Do not buy all six from the same source channel.

---

## 94. Native acquisition creative

The acquisition ad should sell **the channel's recurring value**, not UIORI the company.

Airdrops:

> **Tired of fake airdrops?**
> We label every opportunity with cost, KYC, region and official source.
> Join Crypto Airdrops & Apps.

News:

> **Crypto moves 24/7. Your feed shouldn't.**
> Only the news worth interrupting your day for.

India:

> **Crypto apps & airdrops that actually work for Indian users.**
> Region restrictions, KYC and cost shown clearly.

Test at least two creatives per destination before declaring the source bad.

---

## 95. Stage 3 — AdsGram / Telegram Mini App traffic

AdsGram is attractive because it provides Telegram-native traffic from:
- Mini Apps;
- channels;
- bots;
- alternative Telegram clients.

Its current advertiser documentation states:
- no minimum deposit for AdsGram Network campaigns;
- roughly **100–250 USD₮** is recommended as an initial evaluation budget;
- channel-subscriber conversion tracking is supported;
- tCPC / tCPA optimization is available;
- country/language/device/VPN targeting is available.

A recent provider-published case reports:
- ~11,400 subscribers;
- $1,000 budget;
- 16 days;
- ~75% traffic from Telegram Mini Apps;
- average ~**$0.09/subscriber**.

Treat this as a promising provider case, **not an expected UIORI result**.

### First UIORI AdsGram test

> **$200 total**

**Campaign A — $100**
- Crypto Airdrops & Apps
- English
- crypto/Web3/TMA-relevant targeting

**Campaign B — $100**
- Crypto India | Airdrops & Apps
- India
- English
- crypto/Web3-relevant targeting

Start with CPM/tCPC according to the platform's current recommended bid.

After enough tracked subscriber conversions exist, test conversion optimization instead of assuming it is superior immediately.

---

## 96. Stage 4 — Official Telegram Ads

Official Telegram Ads should be tested because:
- ads appear inside Telegram;
- destination can be our Telegram channel;
- UIORI can target specific public channels;
- Telegram reports resulting joins;
- traffic does not need to leave Telegram.

Current official minimum:

> **0.1 TON CPM**

But minimum CPM is not the market-clearing CPM.

Third-party 2026 crypto data reports materially higher effective costs, including approximately **€1.05 per crypto-channel subscriber** across one large dataset.

Therefore Official Telegram Ads is **not assumed to be our cheapest source**.

### Initial official test

> **$100 equivalent total**

- $50 — Crypto News & Alerts
- $50 — Crypto Airdrops & Apps

Target closely related established channels.

Start near the minimum viable bid for delivery.

Increase only when:
- delivery is too slow **and**
- retained subscriber economics justify it.

Do not bid simply to win the auction.

AdsGram also resells Official Telegram Ads, but its current model includes:
- 10 USD₮ minimum daily budget;
- one-time 500 USD₮ Telegram Ads deposit to unlock all GEOs.

For the earliest small test, use Telegram's direct official platform if practical rather than locking $500 purely to test the reseller route.

---

## 97. Stage 5 — reserve budget for the winner

The first $500 test budget should not be spent blindly upfront.

| Source | Budget |
|---|---:|
| Related-channel native placements | **$120** |
| AdsGram / TMA | **$200** |
| Official Telegram Ads | **$100** |
| Winner retest / contingency | **$80** |
| **Total** | **$500** |

The $80 reserve goes only to the source/channel/creative combination showing the best **retained** economics.

If all sources are poor:

> **do not spend the reserve.**

---

## 98. Why generic external traffic is not in the first $500

Do not begin with:
- generic popunder;
- generic push;
- broad display;
- cheap untargeted social traffic.

The funnel becomes:

> external ad → Telegram open → channel evaluation → join → remain active

Every extra step loses people.

Generic performance networks can be tested later only if Telegram-native sources fail or if a specific source demonstrates strong retained joins.

---

## 99. Cross-promotion architecture

Once multiple UIORI channels have real audiences, we gain an acquisition source competitors cannot cheaply buy:

> **our own network**

But cross-promotion must remain relevant.

### Cluster A — opportunity/apps
- Crypto Airdrops & Apps
- TON Mini Apps & Bots
- Crypto Tools & AI

### Cluster B — information/culture
- Crypto News & Alerts
- Crypto Memes & News
- Crypto Wallets & Stablecoins

### Regional cluster
- Crypto India
- Airdrop Indonesia
- Nigeria Crypto
- Kenya Crypto

Start with roughly:

> **one relevant sister-channel recommendation every 3–5 days per channel**

not daily.

Do not use “join all our 10 channels.”

---

## 100. Why cross-promotion may help Telegram discovery

Telegram officially says Similar Channels are selected based on **similarities in subscriber bases**.

Therefore genuine audience overlap among related UIORI channels may help Telegram understand their thematic relationship.

This is a strategic inference — **not a guaranteed ranking hack**.

Do not force users to join multiple channels merely to manipulate Similar Channels.

---

## 101. 0 → 1,000 subscribers

Goal:

> prove topic + audience + acquisition source.

Use:
- seeded content;
- organic community exposure;
- first six native placements;
- AdsGram test;
- small Official Telegram Ads test;
- source-specific invite links.

At 1K, check:
- 7/30-day retention;
- median 24h views;
- subscriber/view ratio;
- organic forwards;
- which source clearly outperformed.

### 1K sellability checkpoint

A channel can begin very small direct-ad tests around 1K if:
- at least ~30 real organic posts exist;
- median 24h reach is roughly ≥20–25%;
- subscriber growth is clean;
- P25 reach is stable;
- advertiser fit is clear.

Do not offer a Reach Guarantee until enough view history exists.

---

## 102. 1,000 → 5,000

Do not scale all ten equally.

For each Wave A winner:
1. kill acquisition sources above the Red threshold;
2. retest the best source with a new creative;
3. add 2–4 related-channel placements;
4. scale AdsGram only if retained CPJ stays attractive;
5. test Official Telegram Ads only where cohort quality compensates for higher CAC;
6. use relevant sister-channel cross-promotion.

The objective is:

> **5K users we know how to acquire again.**

---

## 103. 5,000 → 10,000

Scale only channels showing:
- stable median/P25 reach;
- good retained subscriber cohorts;
- clean acquisition history;
- consistent editorial identity;
- advertiser relevance.

Growth tools:
- repeated placements in proven related channels;
- broader Telegram Ads targeting;
- AdsGram conversion optimization;
- sister-channel bundles;
- organic forwards;
- Similar Channels discovery;
- occasional collaboration with independent quality channels.

At ~10K, evaluate each channel as a business unit:
- monthly acquisition spend;
- monthly organic growth;
- median views;
- sellable guaranteed reach;
- ad price;
- fill rate;
- advertiser inquiries/orders.

---

## 104. When a channel becomes sellable inventory

Subscriber count alone is not enough.

### Minimum early-sale criteria

A UIORI-owned channel should generally have:
- at least ~1K real subscribers;
- 30+ organic posts;
- at least **two weeks** of stable metrics;
- median 24h reach around ≥20%;
- stable P25 reach;
- no suspicious acquisition spike;
- defined advertiser policy;
- defined standard placement price.

### Reach Guarantee criteria

Require:
- at least two weeks of view-history;
- enough posts to calculate median and P25 reasonably;
- stable view curves;
- known acquisition sources;
- no evidence of manipulated views.

Initial guarantee:

> **65–75% of recent P25 reach**

Minimum live window:

> **6 hours**

Maximum:

> **72 hours**

Then make-good/credit logic applies.

---

## 105. Secondary monetization after 1,500 subscribers / 3 months

AdsGram's current publisher requirements for Telegram channels include:
- channel older than 3 months;
- at least 1,500 subscribers;
- regular activity;
- a post within the previous 14 days.

That can become a **secondary monetization option**, not UIORI's main business.

---

## 106. Scale/stop scorecard

### Scale
If:
- 30-day retained CPJ ≤ $0.15;
- 7-day churn <15%;
- cohort reads posts;
- view ratio remains healthy;
- no bot-quality signal.

### Retest
If:
- retained CPJ $0.15–$0.30;
- audience quality is strong.

Change one major variable:
- creative;
- source channel;
- targeting;
- bid.

### Stop
If:
- retained CPJ >$0.30;
- churn is high;
- joins stop reading;
- source looks fake;
- post views do not rise with subscriber growth.

---

## 107. Creative testing rule

For any scalable source, test at least:
- two hooks;
- two source-channel/audience groups where possible.

Do not change hook, targeting, channel, bid and destination simultaneously.

Otherwise UIORI cannot learn why a campaign won or lost.

---

## 108. First 30-day acquisition experiment

### Week 0
- create/seed all ten;
- start organic posts;
- install tracking;
- baseline view data.

### Week 1
- Wave A organic seeding;
- run first related-channel placements.

### Week 2
- continue manual approval exactly through day 14;
- start two AdsGram tests;
- inspect 72h / 7-day quality;
- low-risk editorial automation may begin after day 14 if V33 rules pass.

### Week 3
- run small Official Telegram Ads tests;
- cross-promote only where relevant;
- kill poor sources.

### Week 4
Compare:
- raw joins;
- 7-day retained joins;
- early 30-day estimates where the full cohort has not matured;
- actual post views;
- cost;
- content performance.

Spend the $80 reserve only on the clear winner.

---

## 109. What success after the first $500 looks like

The first experiment does **not** need to create thousands of subscribers.

Success means UIORI can say:

> “Source X acquires readers for Channel Y at approximately $Z retained CPJ, and those readers produce real post views.”

### Strong result
≤$0.15 retained CPJ + low churn + good reading behavior.

### Acceptable result
$0.15–$0.30 + very strong engagement.

### Failure
All sources >$0.30 or poor reading behavior.

Do not increase budget.

---

## 110. Cross-network economics

As channels grow, UIORI should reduce paid CAC through network effects.

One paid subscriber may voluntarily join several relevant sister channels.

Measure:

> **network memberships per acquired user**

Do not double-count those memberships as unique humans in advertiser claims.

---

## 111. V34 execution decision

V34 closes the pre-launch channel strategy.

Locked sequence:

> **Create/seed 10 → actively acquire for 3 → measure → scale winners → cross-promote → monetize only after real reach exists**

The first paid-growth budget is:

> **$500 staged**

not a commitment to spend $500 regardless of results.

Primary acquisition priority:

1. related-channel native placements;
2. AdsGram/TMA;
3. Official Telegram Ads;
4. own-network cross-promotion as inventory grows;
5. other traffic sources only after evidence.

---

## 112. V34 decisions

1. Use named/source-specific invite links for every trackable placement.
2. First paid channels remain Crypto Airdrops & Apps, Crypto News & Alerts, and Crypto India.
3. Start with $120 native placements + $200 AdsGram/TMA + $100 Official Telegram Ads + $80 reserve.
4. Retained CPJ, not raw joins, is the primary acquisition metric.
5. Green threshold starts at ≤$0.15 per 30-day retained subscriber.
6. $0.15–$0.30 requires strong engagement before scaling.
7. >$0.30 is a stop signal until real advertiser LTV proves otherwise.
8. Cross-promote contextually every few days, never spam all ten channels.
9. Similar Channels overlap is a potential organic network effect, not a manipulation target.
10. A channel may start tiny advertiser tests around 1K only if real reach is healthy.
11. Reach Guarantee uses the corrected **6–72 hour** window.
12. V33's full-manual approval period is corrected to exactly **14 days**.
13. After day 14, proven low-risk post types may automate; sensitive categories remain reviewed.
14. No marketing spend or Telegram/GitHub/Supabase changes were made in V34.

---

## 113. What comes immediately after V34

The broad pre-build research is complete.

The next phase is **execution**, beginning with:

1. reserve/create the ten channels;
2. configure their identities;
3. create the UIORI publishing bot/backend data model;
4. seed the first content;
5. run the first two-week supervised publishing period;
6. begin the staged acquisition experiment.

Marketplace frontend/backend conversion can proceed using the migration sequence already defined in V31 rather than waiting for the channels to reach maturity.

---

# V34 current sources

Official Telegram:
- https://ads.telegram.org/getting-started
- https://core.telegram.org/api/invites
- https://core.telegram.org/bots/api
- https://telegram.org/blog/similar-channels
- https://core.telegram.org/api/recommend

Telega:
- https://telega.io/blog/how-can-i-promote-my-telegram-channel
- https://telega.io/blog/how-to-run-a-telegram-channel-a-comprehensive-telegaio-guide
- https://telega.io/blog/how-to-make-a-telegram-channel-attractive-for-advertisers
- https://telega.io/faq

AdsGram:
- https://docs.adsgram.ai/advertiser/
- https://docs.adsgram.ai/advertiser/launch-campaign
- https://adsgram.ai/
- https://adsgram.ai/blog/adsgram/how-to-check-telegram-subscriber-quality-after-ads
- https://adsgram.ai/blog/adsgram/adsgram-vs-propellerads
- https://t.me/s/adsgram_ai

Current third-party crypto Telegram Ads benchmark:
- https://adsly.pro/guides/crypto-telegram-ads-benchmarks-2026/

**Research boundary:** V34 made no Telegram channels, ad purchases, GitHub changes, Supabase changes, bots or production changes.


---

# V35 — Execution Task 1: non-production branch + marketplace homepage

## Status

**DONE — paused after this task.**

No production deployment was performed.

## Deployment strategy

UIORI now has a dedicated working branch:

> `marketplace-v35`

The production branch remains:

> `main`

All marketplace migration work should continue on the working branch until the full migration is ready for final QA and cutover.

This means the project can follow the founder's preferred workflow:

> **build → verify → continue → final render/QA → merge once**

instead of deploying every partial task.

At the V35 checkpoint:

- `marketplace-v35` is **3 commits ahead of `main`**;
- `marketplace-v35` is **0 commits behind `main`**;
- `main` was not modified;
- UIORI production was not deployed.

## Files changed in Task 1

### Added

`assets/css/pages/marketplace-home.css`

Purpose:

- isolated marketplace homepage styling;
- keeps the existing UIORI white / ink / purple visual language;
- responsive desktop/tablet/mobile layouts;
- no dark-neon crypto redesign;
- reduced-motion handling.

### Rebuilt on the working branch

`index.html`

The old bandwidth/reward homepage was replaced by the advertiser-marketplace identity.

New homepage structure:

1. advertiser-first hero;
2. marketplace buying-flow visual;
3. trust strip;
4. marketplace category section;
5. Why UIORI;
6. reach-backed placement explanation;
7. four-step buying process;
8. final advertiser CTA;
9. updated marketplace footer.

### Updated

`assets/js/components/public-account.js`

The shared public account component no longer injects:

- `Start earning`;
- `/earn/`;
- `/wallet/`.

Guest CTA is now:

> **Start campaign**

Authenticated public account menu currently keeps only:

- Dashboard;
- Settings;
- Log out.

Additional advertiser dashboard routes will be added only when those pages are actually converted.

## Homepage positioning now implemented

### Main headline

> **Advertise on Telegram channels people actually read.**

### Supporting message

> Compare real reach, audience, price, and placement options. Book sponsored posts and track delivery from one marketplace.

### Primary CTA

> **Browse channels**

### Secondary CTA

> **See how it works**

### Core product principle

> **Buy qualified attention, not follower counts.**

### Reach-backed section

The homepage now explains that eligible UIORI-owned inventory may offer:

- **6-hour minimum live period**;
- **72-hour maximum delivery window**;
- make-good or credit when contracted reach underdelivers.

The wording deliberately says:

> **Reach-backed placements, where available.**

This avoids falsely implying that every future channel already qualifies.

## Trust / psychology implemented

The page emphasizes:

- recent reach;
- transparent pricing;
- protected delivery;
- simple buying;
- clear placement terms;
- fewer manual channel-admin conversations;
- comparison before payment.

It deliberately does **not** show:

- fake advertiser counts;
- fake completed campaigns;
- fake partner channels;
- fake subscriber totals;
- fake testimonials;
- fake marketplace activity.

The first production marketplace will earn those numbers before displaying them.

## Existing frontend reused

Task 1 preserves the current UIORI:

- wordmark;
- Inter typography;
- design tokens;
- button system;
- desktop header;
- responsive hamburger;
- mobile drawer;
- footer layout;
- account-state logic;
- authentication integration;
- responsive container system.

The marketplace homepage adds its own page-level CSS rather than rewriting the global UI system.

## V35 verification

Static branch checks passed:

### Homepage

- new marketplace title: **PASS**
- new advertiser hero: **PASS**
- `/marketplace/` navigation present: **PASS**
- new marketplace homepage CSS loaded: **PASS**
- shared public-account component loaded: **PASS**
- old home workflow JS removed from homepage: **PASS**
- old `Start earning` / Mellowtel / unused-internet copy absent: **PASS**
- fake marketplace counts absent: **PASS**

### Responsive CSS

- desktop layout present: **PASS**
- ≤900px breakpoint present: **PASS**
- ≤720px breakpoint present: **PASS**
- ≤520px breakpoint present: **PASS**
- reduced-motion handling present: **PASS**

### Public account component

- `Start campaign` present: **PASS**
- `Start earning` absent: **PASS**
- old `/earn/` account link absent: **PASS**
- old `/wallet/` account link absent: **PASS**
- `/dashboard/` remains: **PASS**

## Intentionally incomplete in V35

The following are **not bugs** at this checkpoint:

- `/marketplace/` is not built yet;
- `/advertising-policy/` is not built yet;
- `/how-it-works/` still contains old business copy;
- advertiser dashboard is not converted yet;
- admin is not converted yet;
- no marketplace database schema exists yet;
- no Telegram publishing backend exists yet;
- no Telegram channels have been created;
- no Supabase data has been deleted;
- no legacy UIORI pages have been removed.

The founder explicitly approved building forward without temporary placeholder pages and completing the migration before one final deployment.

## Next execution task

**V36 should continue with one small task only.**

Recommended next task:

> **Build the marketplace catalog frontend shell on `marketplace-v35`.**

Scope:

- create `/marketplace/`;
- final responsive catalog layout;
- search/filter UI;
- channel-card component structure;
- no invented channel metrics;
- no checkout;
- no backend schema yet;
- reuse existing cards / filters / selects / responsive system;
- commit to the working branch;
- verify;
- pause.

This keeps the migration moving forward without jumping between unfinished areas.

**V35 production boundary:** no deployment, no merge to `main`, no Supabase mutation, no Telegram change, no channel creation, and no production user/data deletion.


---

# V36 — Execution Task 2: marketplace catalog frontend

## Status

**DONE — paused after this task.**

No production deployment was performed.

The working branch remains:

> `marketplace-v35`

Production remains:

> `main`

At the V36 checkpoint:

- `marketplace-v35` is **6 commits ahead of `main`**;
- `marketplace-v35` is **0 commits behind `main`**;
- production remains unchanged.

---

## What was built

### New route

`/marketplace/`

Implemented as:

`marketplace/index.html`

The route is now a real advertiser-facing catalog shell rather than a placeholder page.

### New marketplace CSS

`assets/css/pages/marketplace.css`

The page keeps the existing UIORI design language:

- white/light surfaces;
- ink typography;
- UIORI purple accent;
- soft borders;
- restrained shadows;
- existing header/mobile navigation;
- responsive behavior.

No dark-neon crypto redesign was introduced.

### New marketplace JavaScript

`assets/js/pages/marketplace.js`

The page now has a working client-side catalog model and filtering system.

---

## Launch inventory represented

The catalog uses the ten channel concepts already selected in V32:

1. **Crypto Airdrops & Apps**
2. **Crypto News & Alerts**
3. **TON Mini Apps & Bots**
4. **Crypto Tools & AI**
5. **Crypto Memes & News**
6. **Crypto Wallets & Stablecoins**
7. **Crypto India | Airdrops & Apps**
8. **Airdrop Indonesia | Crypto Apps**
9. **Nigeria Crypto | News & Airdrops**
10. **Kenya Crypto | Airdrops & Apps**

These are represented as **launch inventory**, not falsely presented as already-live measured channels.

---

## Marketplace controls implemented

### Search

Searches across:

- channel name;
- description;
- topic;
- region;
- language;
- audience.

### Topic filter

Current options:

- Airdrops
- Crypto news
- Mini Apps & bots
- Tools & AI
- Memes & culture
- Wallets & stablecoins

### Region filter

- Global
- India
- Indonesia
- Nigeria
- Kenya

### Language filter

- English
- Bahasa Indonesia

### Sorting

- Recommended
- Name A–Z
- Region

### Clear filters

Working reset control restores the default catalog state.

---

## Channel-card structure

Each card currently uses only information already supported by the business plan:

- channel name;
- topic;
- region;
- language;
- audience positioning;
- UIORI-owned status;
- short channel purpose.

The card structure is ready for later live marketplace fields without showing invented values.

Not shown yet because the channels do not have measured live data:

- subscribers;
- median/recent views;
- ERR;
- price;
- placement format;
- availability;
- guaranteed-reach floor;
- booking action.

This is intentional.

UIORI will only publish those fields when their data exists.

---

## Anti-fake-data rule implemented

The marketplace explicitly states:

> **UIORI will not publish invented reach or pricing.**

Subscriber counts, median views, ERR, placement formats, prices, and booking availability will enter the catalog only after the underlying channel exists and those values have been measured.

No fake:

- subscriber counts;
- views;
- prices;
- advertiser activity;
- booking availability;
- completed orders;
- testimonials;

were added.

---

## Responsive catalog behavior

Desktop:

- five-control filter toolbar;
- three-column channel grid.

Intermediate desktop/tablet:

- toolbar reorganizes cleanly;
- two-column card grid.

Tablet:

- hero becomes single-column;
- filter controls become two-column.

Mobile:

- one-column toolbar;
- one-column catalog;
- full-width search;
- cards simplify vertically.

Small mobile:

- results controls stack;
- card metadata becomes one-column.

Reduced-motion handling is included.

---

## V36 verification

### Catalog HTML

- canonical `/marketplace/`: **PASS**
- active Marketplace navigation: **PASS**
- search control: **PASS**
- topic filter: **PASS**
- region filter: **PASS**
- language filter: **PASS**
- sorting control: **PASS**
- catalog grid: **PASS**
- fake numeric marketplace metrics: **ABSENT**

### Catalog CSS

- desktop 3-column grid: **PASS**
- ≤1100px layout: **PASS**
- ≤860px tablet layout: **PASS**
- ≤640px mobile layout: **PASS**
- ≤430px small-mobile layout: **PASS**
- reduced-motion handling: **PASS**

### Marketplace JavaScript

- exactly **10 channel objects**: **PASS**
- all selected launch-channel identities represented: **PASS**
- search/filter logic: **PASS**
- sorting logic: **PASS**
- clear/reset logic: **PASS**
- no `price` data: **PASS**
- no `views` data: **PASS**
- no `subscribers` data: **PASS**
- JavaScript syntax parse: **PASS**

---

## Files added in V36

1. `marketplace/index.html`
2. `assets/css/pages/marketplace.css`
3. `assets/js/pages/marketplace.js`

No existing production file was removed.

---

## Intentionally not done in V36

- no checkout;
- no channel-detail pages;
- no Supabase marketplace schema;
- no live channel metrics;
- no payments;
- no booking;
- no Telegram bot;
- no Telegram channels created;
- no production deployment;
- no legacy-data deletion.

These remain separate execution tasks.

---

## Next execution task — V37

The next logical isolated task is:

> **Marketplace database v1 in Supabase, alongside the legacy system.**

Scope should remain narrow:

- create the minimal marketplace tables;
- correct RLS from day one;
- preserve current Auth;
- preserve Google OAuth;
- preserve current admin access;
- do not delete legacy reward/earning tables yet;
- do not connect checkout yet;
- verify schema and policies;
- pause.

This follows the locked migration sequence:

> **new marketplace schema alongside old → frontend → dashboard/admin conversion → payments → QA → cutover → legacy deletion**

---

**V36 production boundary:** no merge to `main`, no deployment, no Supabase mutation, no Telegram mutation, no paid acquisition, and no legacy deletion.


---

# V37 — Execution Task 3: marketplace database v1

## Status

**DONE — paused after this task.**

V37 created the first marketplace database layer in the existing Supabase `UIORI` project.

This was an **additive migration** only.

No legacy reward/earning table, Auth configuration, Google OAuth configuration, existing profile row, user account, storage object, or Edge Function was deleted or rewritten.

---

## Supabase project

Project:

> `UIORI`

Project ref:

> `hnqrksegigrgtflswhzw`

Database:

> PostgreSQL 17

---

## Important implementation decision

The existing `public.profiles` table was **not changed in V37**.

It still contains legacy:

- activation state;
- restriction state;
- role;
- profile fields.

Those fields are still used by the current live UIORI system.

Changing them before the new dashboard/admin migration would create unnecessary risk.

The marketplace layer therefore sits alongside the legacy system and uses Supabase Auth user IDs directly where advertiser ownership is required.

---

## New marketplace tables

### 1. `public.channels`

Purpose:

Telegram advertising inventory.

Core fields:

- `id`
- `slug`
- `telegram_handle`
- `display_name`
- `description`
- `category`
- `language`
- `region`
- `ownership_type`
- `status`
- `verified_at`
- timestamps

Rules:

- Telegram handle stored lowercase without `@`;
- handles are unique;
- slugs are unique;
- ownership type: `uiori` / `partner`;
- status: `draft` / `active` / `paused` / `archived`.

Public clients can read only **active** channels.

No client can create/edit channel inventory directly.

---

### 2. `public.channel_metrics`

Purpose:

Measured reach snapshots.

Fields include:

- subscriber count;
- recent views;
- median 24h views;
- P25 24h views;
- P25 72h views;
- ERR percent;
- measurement timestamp.

Only metrics belonging to an **active channel** can be read publicly.

All writes remain server/admin controlled.

---

### 3. `public.channel_offers`

Purpose:

Sellable advertising products.

Fields include:

- channel;
- format;
- price in cents;
- currency;
- optional guaranteed-view floor;
- optional minimum live hours;
- optional maximum delivery hours;
- active state.

This supports both:

- traditional placement products;
- future UIORI Reach Guarantee products.

Reach-backed fields remain empty until real channel history exists.

Only active offers on active channels can be read publicly.

All writes remain server/admin controlled.

---

### 4. `public.campaigns`

Purpose:

Advertiser campaign records.

Fields include:

- advertiser UUID;
- title;
- structured creative JSON;
- destination;
- campaign status;
- currency;
- total amount;
- timestamps.

Campaign states:

- `draft`
- `review`
- `funded`
- `scheduled`
- `live`
- `completed`
- `cancelled`
- `refunded`

Advertisers may currently:

- read their own campaigns;
- create their own **draft** campaign;
- edit their own **draft** campaign.

They cannot directly:

- mark a campaign funded;
- change the server-calculated amount;
- move the campaign into privileged states.

Those transitions remain server controlled.

`advertiser_id` intentionally remains an audit UUID rather than a foreign key to `auth.users`, so historical commercial records can survive a future advertiser account deletion.

---

### 5. `public.placements`

Purpose:

Connect campaigns to Telegram channels.

Fields include:

- campaign;
- channel;
- offer;
- scheduled time;
- published time;
- Telegram message URL;
- delivery status;
- guaranteed-view snapshot;
- delivered views;
- price snapshot;
- delivery verification time.

Advertisers may read placements belonging to their own campaigns.

They cannot create or modify placement records directly.

---

### 6. `public.payments`

Purpose:

Future payment/accounting records.

Fields include:

- advertiser UUID;
- campaign;
- amount;
- asset;
- network;
- payment status;
- transaction reference;
- confirmation/refund timestamps.

Payment states currently supported:

- `pending`
- `confirming`
- `confirmed`
- `failed`
- `refunding`
- `refunded`

Advertisers may read only their own payment records.

They cannot create, confirm, modify, or refund a payment from the browser.

No payment provider/network decision was made in V37.

---

### 7. `public.favorites`

Purpose:

Saved marketplace channels.

Authenticated users may:

- read their own favorites;
- save a channel;
- remove their own saved channel.

They cannot read or modify another user's saved channels.

---

## RLS / permission model

RLS is enabled on **all seven new tables**.

### Anonymous

Can only `SELECT`:

- active `channels`;
- `channel_metrics` belonging to active channels;
- active `channel_offers` belonging to active channels.

Cannot access:

- campaigns;
- placements;
- payments;
- favorites.

### Authenticated advertiser

Can read the same public catalog data.

Can:

- select own campaigns;
- insert own draft campaigns;
- update own draft campaigns;
- select placements belonging to own campaigns;
- select own payments;
- select/insert/delete own favorites.

Cannot directly:

- create/edit channel inventory;
- write metrics;
- write offers;
- create placements;
- create payments;
- mark payments confirmed;
- mark campaigns funded.

### `service_role`

Retains privileged backend access.

It must remain server-side and must never be exposed in the browser.

---

## Explicit grants

V37 uses both:

1. Postgres grants;
2. Row Level Security.

This follows Supabase's current 2026 security model, where public tables are not assumed to be automatically exposed to Data API roles.

The client receives only the operations it actually needs.

---

## Performance indexes

Created indexes for:

- channel status/category;
- channel region/language;
- metric snapshots by channel/time;
- active offers by channel;
- campaigns by advertiser/time;
- campaign status;
- placements by campaign;
- placements by channel/status;
- placements by offer;
- payments by advertiser/time;
- payments by campaign;
- payment transaction reference;
- favorites by channel.

Supabase initially flagged two unindexed foreign keys:

- `favorites.channel_id`
- `placements.offer_id`

Both were fixed immediately in V37.

After the fix, those warnings disappeared.

---

## Migrations applied

1. `create_marketplace_v1`
2. `index_marketplace_v1_foreign_keys`

Both completed successfully.

---

## V37 verification

### Data state

All new marketplace tables currently contain:

> **0 rows**

This is intentional.

No fake Telegram handles, metrics, prices, campaigns, or payment data were seeded.

### Access verification

Verified:

- anonymous `channels` SELECT privilege: **YES**
- anonymous `campaigns` SELECT privilege: **NO**
- authenticated campaign INSERT privilege: **YES**
- authenticated payment INSERT privilege: **NO**

RLS further restricts permitted rows.

### Security advisor

No new marketplace RLS/security finding was reported.

One pre-existing Auth warning remains:

> **Leaked Password Protection Disabled**

This warning existed before V37 and is not caused by the marketplace schema.

It should be handled during the Auth/security migration rather than mixed into this task.

### Performance advisor

No missing marketplace foreign-key index remains.

The only marketplace index notices are currently **unused index** informational notices, which are expected because the seven new tables contain zero rows and have not received production queries yet.

Do not remove those indexes based on an empty-database unused-index report.

---

## Current production boundary

V37 changed the database schema additively, but:

- did not delete old tables;
- did not delete old users;
- did not alter Google OAuth;
- did not alter current profile rows;
- did not modify existing reward data;
- did not modify current Edge Functions;
- did not connect checkout;
- did not create payment processing;
- did not merge the marketplace frontend branch to `main`;
- did not deploy the new frontend;
- did not create Telegram channels.

---

## Manual Telegram step now unblocked

The ten Telegram channel identities can now be reserved manually.

The database remains empty until the real public handles are known.

After the founder creates/reserves the channels, UIORI can insert their exact:

- display names;
- usernames;
- descriptions;
- category;
- language;
- region;
- ownership type;

without placeholder identities.

---

## Next execution task — V38

Recommended next isolated software task:

> **Advertiser dashboard conversion on `marketplace-v35`.**

Reuse the current app shell and change the advertiser navigation toward:

- Overview
- Campaigns
- Saved
- Billing
- Settings

No payment processing needs to be implemented in that same task.

The Telegram channel creation/reservation can happen manually in parallel before V38 begins.

---

**V37 checkpoint:** marketplace database v1 is live and secured; legacy UIORI remains intact; no production frontend cutover has occurred.


---

# V38 — Execution Task 4: advertiser dashboard conversion

## Status

**DONE — paused after this task.**

V38 converts the existing account dashboard on the isolated marketplace branch into the first real advertiser-facing UIORI dashboard.

Working branch:

> `marketplace-v35`

Production branch:

> `main`

At the V38 checkpoint:

- `marketplace-v35` is **10 commits ahead of `main`**;
- `marketplace-v35` is **0 commits behind `main`**;
- no merge to `main` occurred;
- no production deployment occurred.

---

## What changed

### `dashboard/index.html`

The old reward/earning dashboard was replaced on the migration branch.

Removed from the dashboard:

- Available balance;
- earning status;
- milestones;
- Contribution Points;
- streak;
- level;
- Earn navigation;
- Wallet navigation;
- earning setup CTA;
- withdrawal snapshot;
- reward activity copy;
- `progress-data.js`;
- `contribution-heartbeat.js`;
- legacy dashboard dependency on `account-access.js`.

The account shell itself was retained.

---

## New advertiser navigation

Desktop and mobile dashboard navigation now uses:

1. **Overview**
2. **Campaigns**
3. **Saved**
4. **Billing**
5. **Settings**

Bottom actions remain:

- Help;
- Log out.

`Campaigns`, `Saved`, and `Billing` are the locked future marketplace routes from the V31 architecture.

They are not built in V38.

V38 does not create temporary placeholder pages merely to make those URLs exist.

---

## Dashboard primary action

The primary CTA is now:

> **New campaign**

At this stage it links to:

> `/marketplace/`

because selecting inventory is the natural first action before the campaign-order flow is built.

---

## Real advertiser metrics

The dashboard now shows four account metrics:

### Campaigns

Exact count of the authenticated advertiser's campaigns from:

> `public.campaigns`

### Active

Exact count of campaigns in:

- Review
- Funded
- Scheduled
- Live

### Saved channels

Exact count from:

> `public.favorites`

### Confirmed spend

Sum of the authenticated advertiser's payment records where:

> `status = confirmed`

from:

> `public.payments`

No payment is considered spend merely because it exists or is pending.

---

## Recent campaigns

The dashboard reads the advertiser's five most recent campaign records.

Shown fields:

- campaign title;
- campaign status;
- creation date.

Supported status labels:

- Draft
- In review
- Funded
- Scheduled
- Live
- Completed
- Cancelled
- Refunded

If the advertiser has no campaigns, the dashboard shows a truthful empty state.

No sample/fake campaigns are inserted.

---

## First-campaign empty state

New accounts see:

> **Your first campaign starts with the audience.**

with:

- Browse channels;
- How it works.

The copy explicitly avoids promising reach/pricing before real underlying channel data exists.

---

## Authentication behavior

V38 preserves existing Supabase Auth.

The advertiser dashboard:

1. calls `auth.getUser()`;
2. redirects anonymous visitors to Login;
3. preserves the requested dashboard URL through `next`;
4. reads the existing profile name/avatar only for account identity;
5. uses the authenticated UUID plus V37 RLS for marketplace data;
6. preserves normal sign-out.

V38 deliberately does **not** rewrite the old shared earning `account-access.js` yet because unfinished legacy Earn/Wallet pages still depend on it on the migration branch.

This isolates the new advertiser dashboard from the old earning state machine.

---

## Files changed

### Rebuilt

`dashboard/index.html`

### Rebuilt

`assets/css/pages/dashboard.css`

### Added

`assets/js/pages/advertiser-dashboard.js`

---

## Responsive behavior

The advertiser dashboard keeps the existing UIORI app shell and mobile drawer.

New page-level behavior:

### Large desktop

- four metric cards in one row;
- advertiser CTA remains top-right;
- three quick-access cards;
- two-column lower information area.

### Intermediate desktop/tablet

- metric cards become 2 × 2.

### Tablet/mobile

- CTA becomes full width;
- first-campaign card stacks;
- quick actions become one column;
- lower information cards become one column.

### Small mobile

- metrics become one column;
- recent campaign rows stack;
- status badge remains readable.

Breakpoints verified:

- `≤1050px`
- `≤760px`
- `≤540px`

Reduced-motion handling is retained.

---

## V38 verification

### Dashboard HTML

- advertiser title/copy: **PASS**
- Overview navigation: **PASS**
- Campaigns navigation: **PASS**
- Saved navigation: **PASS**
- Billing navigation: **PASS**
- Marketplace CTA: **PASS**
- advertiser dashboard JS loaded: **PASS**
- `/earn/` links: **ABSENT**
- `/wallet/` links: **ABSENT**
- `progress-data.js`: **ABSENT**
- `contribution-heartbeat.js`: **ABSENT**

### JavaScript

- Supabase Auth user check: **PASS**
- exact campaign count: **PASS**
- exact active-campaign count: **PASS**
- exact saved-channel count: **PASS**
- confirmed-payment-only spend query: **PASS**
- recent campaign query limited separately to five: **PASS**
- JavaScript syntax parse: **PASS**

A first verification pass caught an implementation error where the campaign count would have been derived from the five recent rows.

That was corrected before V38 was closed.

The final implementation uses separate exact-count queries.

### Branch

- ahead of `main`: **10 commits**
- behind `main`: **0 commits**
- production merge: **NO**
- production deploy: **NO**

---

## Intentionally not done in V38

- no `/campaigns/` page yet;
- no `/saved/` page yet;
- no `/billing/` page yet;
- no campaign creation/order flow;
- no checkout;
- no crypto-payment integration;
- no admin conversion;
- no Telegram publishing bot;
- no legacy table deletion;
- no legacy user deletion;
- no production cutover.

These stay separate tasks.

---

# V38 side finding — why the four country Telegram channels stayed private

The uploaded Telegram screenshots establish the current state:

### Successfully public

1. **Crypto Airdrops & Apps**
   - `@CryptoAirdropsApps`

2. **Crypto News & Alerts**
   - `@CryptoNewsAlertsHQ`

3. **TON Mini Apps & Bots**
   - `@TONMiniAppsDaily`

4. **Crypto Tools & AI**
   - `@CryptoToolsAI`

5. **Crypto Memes & News**
   - `@CryptoMemeWire`

6. **Crypto Wallets & Stablecoins**
   - `@CryptoWalletsDaily`

### Created but still private

7. **Crypto India | Airdrops & Apps**
8. **Airdrop Indonesia | Crypto Apps**
9. **Nigeria Crypto | News & Airdrops**
10. **Kenya Crypto | Airdrops & Apps**

---

## Root cause

Current Telegram configuration exposes two separate limits:

> `channels_public_limit_default = 10`

and:

> `channels_public_limit_premium = 20`

Telegram defines these as the maximum public channels or supergroups a non-Premium / Premium account may create.

Telegram's API also exposes the explicit server error:

> `CHANNELS_ADMIN_PUBLIC_TOO_MUCH`

meaning the user is administrator/owner of too many public channels and must make another public channel private before assigning a new public username.

Therefore the evidence strongly indicates:

> **the account hit Telegram's public-channel/supergroup limit.**

This is different from the number of channels that may simply exist or be joined.

The account can contain more channels, but the public-username ownership/admin ceiling is separate.

---

## Not a country + crypto keyword ban

No Telegram rule or current technical documentation was found that prohibits public channels merely because their title combines:

- India + crypto;
- Indonesia + crypto/airdrop;
- Nigeria + crypto;
- Kenya + crypto.

Telegram publicly supports normal public channels with usernames.

Its general Terms prohibit spam, scams, illegal goods/services and other prohibited public content — not these country/crypto title combinations.

The original UIORI market research also found existing public crypto channels for these countries.

Therefore:

> **Do not replace the country-specific identities with random names.**

The country keyword is commercially useful and should stay.

---

## Why Telegram appears to keep loading

Telegram's underlying API has a clear error for this state, but the current Desktop/mobile UI is evidently not surfacing it cleanly in this account.

The fact that the same behavior occurs on both Desktop and mobile is consistent with a server-side account limit rather than a local app-cache problem.

Closing/reopening the client therefore does not change it.

---

## Correct fix

### Option A — best if existing old public channels are no longer needed

Free four public slots.

For an old channel/supergroup that UIORI no longer needs publicly:

> Manage → Channel/Group Type → Private

Removing its public username frees a public slot without requiring UIORI to delete the chat/history.

Then convert the four already-created country channels to Public.

Do **not** recreate them.

### Option B — Telegram Premium

Premium currently raises the public-channel/supergroup limit:

> **10 → 20**

This is the simplest route if keeping all older public channels is valuable.

### Option C — second owner account

A second Telegram account can own some channels if UIORI wants to avoid depending on Premium.

The UIORI publishing bot can later administer channels regardless of which founder-controlled account owns them.

This is operationally more complex than simply freeing old unused public slots.

---

## Country handles to try after slots are available

Do not change the channel names.

Try the original first-choice usernames immediately:

### India

> `@CryptoIndiaApps`

Fallbacks:

- `@IndiaCryptoAirdrops`
- `@CryptoIndiaDaily`
- `@IndiaCryptoDesk`

### Indonesia

> `@AirdropIndonesiaApps`

Fallbacks:

- `@AirdropIDDaily`
- `@CryptoAppsIndonesia`
- `@AirdropIDDesk`

### Nigeria

> `@NigeriaCryptoDaily`

Fallbacks:

- `@NaijaCryptoNews`
- `@NigeriaCryptoApps`
- `@NaijaCryptoDesk`

### Kenya

> `@KenyaCryptoDaily`

Fallbacks:

- `@KenyaCryptoApps`
- `@CryptoKenyaNews`
- `@KenyaCryptoDesk`

Username availability is only secured after Telegram actually assigns the public username.

---

## Database decision

The V37 `channels` table remains intentionally unseeded during V38.

Reason:

Six final public handles are known, but four country handles are not yet reserved.

The cleaner sequence is:

> free public slots / upgrade → reserve the four handles → insert all ten real channel identities together

rather than creating partial placeholder inventory.

---

## Next execution task — V39

Next isolated software task:

> **Campaign order flow v1**

Build the advertiser path:

> **Channels → Creative → Schedule → Review**

with Payment remaining a later controlled step until the crypto-payment/accounting decision is implemented.

V39 should build forward from:

- V36 marketplace catalog;
- V37 marketplace schema;
- V38 advertiser dashboard.

No production merge should occur yet.

---

## V38 Telegram sources

Official Telegram:

- `https://core.telegram.org/api/config`
- `https://core.telegram.org/api/premium`
- `https://core.telegram.org/method/channels.getAdminedPublicChannels`
- `https://core.telegram.org/method/channels.checkUsername`
- `https://core.telegram.org/method/channels.updateUsername`
- `https://telegram.org/faq_channels/`
- `https://telegram.org/tos`

---

**V38 checkpoint:** advertiser dashboard conversion is complete on `marketplace-v35`; Telegram country-channel issue is identified as the public-channel limit, not a country/crypto naming ban; production remains untouched.
