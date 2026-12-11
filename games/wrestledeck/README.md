# CT WrestleDeck — Main Event rebuild (1.1)

A standalone original iPhone wrestling collectible-card battler for CTInteractive.
The owner rejected the first stat-comparison beta's gameplay and presentation.
This update replaces its screens, artwork, match loop and progression. The app
identity stays `com.ctnetworkstudios.wrestledeck`, Apple app `6846138242`.

## What is playable

- Eleven original wrestlers with individual cinematic character art, tier frames,
  visible stats, levels and wrestling styles. All owner-specified **base stats,
  signature names and signature percentages** are unchanged in `engine.js`.
- Four-card decks. A contest deals three singles bouts (one point each) and one
  tag bout (two points), in varied order. Each challenge specifies one or two
  stats. Select one wrestler or a tag pair before the fixed AI play is revealed.
- Reuse a wrestler at a 12% stat penalty for each prior appearance, minimum 64%.
  Same-style tag pairs gain 12%; Brawler/Flyer and Showman/Technician pairs gain
  8%. Other pairs receive no chemistry bonus. Effects are displayed before play.
- Two momentum charges per contest. Spending one activates eligible selected
  wrestlers' signatures on the specified stat. The AI plan and signature use
  are committed when the contest begins; it does not react to your selection.
- Animated card clashes in an arena, entrances, impact cues, signature callouts,
  energy bars, covers and a three-count. These are animated card bouts, not a
  real-time 3D wrestling simulator. The animation illustrates the saved result;
  it does not introduce undisclosed damage rolls or timing input. Skip and
  reduced-motion modes are supported.
- Exhibition against AI and an eight-stop Road to Gold championship tour.
  Each tour stop's first victory awards a separate coin bonus.
- Match rewards: win 120 coins + 2 picks; draw 70 coins + 1 pick; loss 50 coins
  + 1 pick. Used cards gain 10 XP on a win and 6 otherwise, once per wrestler.
- A saved 12-card draft board. Each pick grants a wrestler, counts duplicates,
  and spends exactly one earned pick. Revealed slots cannot be selected again.
- Card training: 20 XP per level, +4% stats per level above level 1, level 5
  standard cap. Paid training costs current level × 60 earned coins for the
  next level. At level 5, combine two copies into one Pro card: +15% stats and
  a level 10 cap. Combining consumes one duplicate and preserves training XP.
- One-wrestler packs for 150 earned coins. Rarity odds remain 60% Common,
  25% Rare, 12% Epic, 3% Legendary, uniformly sampled inside a rarity. Draft
  board cards independently use the same distribution; no rarity is guaranteed.
- No purchases, advertising, tracking, online opponents or external game calls.

## Existing beta saves

The native save key remains `wrestledeck-save-v1`. Version 1 saves migrate once
to schema 2, preserving the collection, duplicates, coins, record and any paid
unrevealed pack. The deck expands to four. Two welcome draft picks are granted
once. Completed old matches collect their original reward; an unfinished old
match is replaced with a disclosed 35-coin migration credit. This is shown in
the update introduction. New contests save before every animation and resume at
the saved result. Rewards cannot be claimed twice.

A separate backup key is permitted by the native bridge and updated before the
primary save. Native saves use app-owned atomic files rather than local file
origin storage. Invalid saves fall back to the last backup with a visible notice.

## Build and test

```sh
node --test games/wrestledeck/tests/engine.test.cjs games/wrestledeck/tests/main-event.test.cjs
python3 games/wrestledeck/build.py
python3 -m http.server 8787 --directory games/wrestledeck
python3 games/wrestledeck/tests/browser_smoke.py
```

The browser test requires Python Playwright and Chromium; an existing browser
may be selected with `CHROMIUM_EXECUTABLE`. `index.html` is generated and ignored
by Git. It embeds the full roster, rules, UI, eleven portraits and arena. The
Xcode build generates the same file directly into the application bundle.

Artwork in `assets/` was generated for this original game with the built-in
image-generation tool, then encoded as WebP for the offline bundle. The prompt
direction and character design descriptions are in `assets/art-direction.json`.
There are no borrowed wrestler photographs or third-party branding.

## iPhone delivery

Open `ios/WrestleDeck.xcodeproj`, shared scheme `WrestleDeck`. iPhone portrait,
iOS 17+, version 1.1. The protected TestFlight workflow rechecks the exact source
and creates an unsigned archive before signing. Uploads run from `main` only
when explicitly requested manually or by a `[testflight]` release commit.
The existing signing environment and distribution certificate are reused with
this app's own `WrestleDeck App Store` provisioning profile. Internal group:
`Owner Testing` (`f4ad58d3-bc32-42d0-9608-b337e31336cf`). Build assignment is manual.
