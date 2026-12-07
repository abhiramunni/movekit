# MoveKit — Moving House, Sorted

A house move is a hundred small jobs. MoveKit lines them up by week, room and rupee — so nothing is left for the last night.

**Live:** https://abhiramunni.github.io/movekit/

## What it does

- **Your move, one card** — from → to, moving day, a live countdown (19 days to Sat 26 Dec 2026 in the sample move) and a progress ring. Edit the move any time.
- **The move, week by week** — 24 jobs across five weeks (3 weeks to go → moving day → first week after), tick them off and the ring moves. 9 of 24 done in the sample.
- **Boxes, by room** — 18 labelled boxes across 6 rooms (Kitchen, Bedroom, Living room, Study, Bathroom, Misc), 7 packed in the sample, 4 marked FRAGILE. Add your own boxes, mark them packed, delete them. The label panel always names the next box to pack.
- **Movers, compared honestly** — three indicative Bengaluru 1BHK quotes for December 2026 (SwiftShift ₹11,500 full service, CityMove ₹9,800, local tempo + helpers ₹6,500), with what is and is not included. Pick one and it stays picked.
- **What the move costs** — planned vs spent by category (planned ₹28,500, spent ₹5,700 in the sample). Log a spend and the bars update; over-budget categories turn red.
- **Who needs your new address?** — ten places to update (bank, Aadhaar, employer, gas, internet…), 3 done in the sample.
- **Utilities, moved over** — electricity, water, internet and gas with To do / Booked / Done status.
- **The first-night box** — 8 essentials, 5 packed in the sample. Pack it last, open it first.
- **Plain-words guides** — six cards: getting your deposit back, packers vs DIY maths, packing fragile, moving with plants and pets, the first week in your new home, and your rent agreement in plain words.
- **Copy your move plan** — one tap copies the whole plan as text.

## Details

- Single self-contained HTML file (plus two photos). No backend, no signup, no tracking — everything saves in `localStorage` on your device.
- Warm editorial design (ivory paper, espresso ink, bronze, amber and terracotta), Fraunces + Inter, cinematic box-packing intro with tap-to-skip (quick on return visits), Ken Burns drift on the photos, 3-step onboarding coach.
- Remove the sample move, or erase everything with a two-tap confirm. Your own entries survive removing the samples.
- Mover prices are indicative Bengaluru 1BHK quotes for December 2026 — get a fresh written quote before booking. Deposit and notice rules vary by agreement; your rent agreement is the final word.

## Files

- `index.html` — the app (photos embedded as base64 in the local build)
- `index-publish.html` — the published file (photos as repo-root `movekit-hero.webp` / `movekit-flatlay.webp`)
- `qa-test.js` — 72 headless jsdom assertions (all passing)
- `movekit-hero.webp` / `movekit-flatlay.webp` — AI-generated warm-editorial photos
- `favicon.svg`, `.nojekyll`, `LICENSE` (MIT), `MANIFEST.txt`, `404.html`, `robots.txt`

## Seed numbers (hand-checked, 7 Dec 2026)

- Countdown: 7 Dec → 26 Dec 2026 = 19 days.
- Tasks: 24 total, 9 done (3-weeks 4/6, 2-weeks 3/6, final week 2/6, moving day 0/3, first week 0/3) = 38%.
- Boxes: 18 total, 7 packed = 39%; fragile 4. Rooms: Kitchen 2/4, Bedroom 2/5, Living room 1/4, Study 2/3, Bathroom 0/1, Misc 0/1.
- Budget: planned ₹28,500 (Movers 12,000 + Packing 3,000 + Tempo 2,500 + Cleaning 1,500 + Deposit top-up 8,000 + Misc 1,500); spent ₹5,700 (2,400 + 2,500 + 500 + 300) = 20%; ₹22,800 left.
- Address changes 3/10 done; first-night box 5/8 packed.
