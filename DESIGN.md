# Design

<!-- impeccable:design-schema 1 -->

## Direction

**Graphite & Elite Blue** — confident, contemporary, built around real job-site work. Dark graphite stages for the hero and portfolio, warm bone pages for reading, and the bright blue of the Elite saw-blade logo as the single accent. Its own identity, deliberately distinct from Camila's Cleaning (no serif, no ivory/navy editorial, no square controls).

## Visual World

- Graphite #0d1014 (hero, work, footer), bone #f3f1ec (services, process), sand #e8e4dc (reviews).
- Elite blue #0f7bc4 for primary actions and the contact panel; light blue #5bbcf5 for accents on dark.
- Only real Elite project photos and crew videos (`public/work`). No stock, no renders.
- Rounded media (18–28px), pill buttons and tabs, soft deep shadows.

## Typography

- Archivo variable for everything. Headlines: weight 750, width 118% (expanded), tight -0.035em tracking, `clamp()` sizes so mobile never inherits desktop scale.
- Body 15–17px at normal width. Small uppercase eyebrows with 0.14em tracking.

## Composition

1. Floating pill header (transparent over hero, graphite glass on scroll).
2. Hero: expanded headline + CTAs + Google rating; mosaic of hero loop video and two photos; stats bar.
3. Services: desktop index list with live image preview; mobile swipe cards. Each opens its gallery filter.
4. Work: category pills with counts, masonry that keeps each photo's real proportion, 12 shown then "Show all", full-screen viewer; crew video strip (loads on tap).
5. Process: four numbered steps beside a layered photo pair.
6. Reviews: rating card + two counter-moving rows of the 18 real Google reviews.
7. Contact: Elite-blue panel, call/text/email pills, white form card.
8. Footer: graphite, logo, three columns, Master Digital credit.

## Interaction

- Fade-up reveals via IntersectionObserver (content visible without JS); disabled under reduced motion.
- Hero video muted loop with pause control; reduced motion pauses it.
- Viewer: native `<dialog>`, Esc/arrow keys, close button, click outside, background scroll locked.
- Mobile sticky action bar appears only after the hero.

## Responsive Behavior

- Tested at 375px and 1440px. No page-level horizontal scroll; horizontal strips scroll inside themselves. Tap targets ≥44px.
