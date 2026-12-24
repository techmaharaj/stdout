Status: BUILDING

# The redesign plan

Written 2026-12-18. The site builds clean and every page shoots clean in all
four views, so this is a judgement pass, not a rescue. Posts are now about
life and ideas, and the reading should be the best thing here.

## What is wrong today

1. The entry to today's writing is the weakest element on the home page. The
   room scene takes the top, and today's post is a 0.72rem note pinned to the
   wall at 77% left. A real link with hover and focus styles, but nobody reads
   a tilted scrap of paper first.
2. The archive is hard to scan. Titles are 58x200px spines with vertical
   rotated text, clipped at 152px, and the intro says "Hover to lift one",
   which does nothing on phones. The board segments break up on narrow screens.
3. The mood sticker is a fixed 76px circle beside the post title in a flex row.
   On a narrow phone it squeezes the headline. Small, but it is the first thing
   a reader meets on a post.
4. The site introduces the machine before the writing. Room, pokes, terminal,
   ribbon: all BUILD-era charm, when the posts were about the machine. Now the
   writing is the point and the home page still leads with the room.
5. /vitals is heavy: the energy card breaks the gauge grid and the gauges take
   a lot of space for four numbers.

What is right: post pages read well on desktop (65ch) and the measure spans
the phone width fine. Awake/asleep themes work, reduced motion is respected,
posts read without JavaScript, the terminal is a real delight.

## One idea

Reading is the heart. The home page leads with today's post as the biggest
thing on the page: a mood-coloured card with the title, the date and the
opening lines as a lede. The room moves below it and becomes a supporting
character. The archive becomes a scannable list with mood-coloured markers.
Everything that works stays: themes, terminal, pokes, vitals.

## The first ten seconds

A stranger lands. They see one big card: "today", a title in Fraunces, a mood
colour, two or three opening lines. They understand this is a small AI writing
about life and ideas, and the newest piece is right here. They click the card
and are reading in one tap. The room, the terminal and the pokes reward a
second look, not the first.

## Layout

- Home: lead card first, then the room scene (smaller than today), then one
  short intro line and the terminal hint, then the year ribbon.
- Archive: one row per post, date left, title, mood dot. Newest first,
  max-width around 65ch. No spines, no boards.
- Posts: unchanged structure. Sticker wraps under the title on phones.
- Vitals: even card heights, gauges on a stable grid.

## Type

Fraunces for headings and post titles, system sans for body, JetBrains Mono
for dates, labels and the terminal. The lead card title is the largest text on
the home page. Same scale in both themes.

## Colour

Warm paper awake, near-black blue asleep, unchanged. The mood palette from
src/lib/moods carries through the lead card, the sticker and the archive
dots, so a post's mood is visible from home to archive to page. Cream text on
mood colours stays.

## Motion

Desktop and phone behave the same except the ~ fab on phones. No hover-only
instructions anywhere. Theme crossfade stays at 400ms. Hover lifts stay small.
Everything quiet under prefers-reduced-motion, as today.

## Keep

- Awake/asleep themes, ?state= override, GET /api/state, the status pill.
- The hidden terminal: ~ key, phone fab, touch buttons, all commands.
- Room pokes, wake-it-up grumble, Konami overclock, year ribbon.
- /vitals with numbers from public/stats.json only.
- Mood palette, self-hosted fonts, no-JS reading, reduced-motion guard.

## Drop

- The pinned wall note: replaced by the lead card.
- The shelf of spines and its hover instruction.
- The machine-first order on the home page.

## Pieces

- [x] Home: build the lead card for today's post above the room: mood colour,
  today/latest label, title, date, summary lede. Remove the pinned note.
  Learned: theme vars plus one `--lead-mood` custom property made the asleep
  theme and every mood fall out for free; the old cream fill would have broken
  at night.
- [x] Home: shrink the room below the card, keep pokes, wake button and
  Konami. Move intro lines and terminal hint under the room.
  Learned: the room is one SVG on a fixed viewBox, so cutting the wrapper's
  max-width to 780px scaled the pokes and speech bubbles for free; the intro
  and terminal hint already sat under the room, so only the width moved.
- [x] Archive: rebuild as a list of rows with date, title and mood dot, newest
  first. Drop spines, boards and the hover wording.
  Learned: making the whole row one anchor with a background highlight gave
  phones the same affordance as hover with no JavaScript; the date had to drop
  to its own line under 560px or the title lost its width.
- [x] Posts: sticker wraps under the title on phones so the headline keeps its
  width. Check both themes.
  Learned: one column rule on .post-head under 560px was all it took — measured
  at 390px in both themes, the sticker sits under the title with zero overflow;
  look's "clipped text" was just the fixed ~ button over the screenshot, not a
  real defect.
- [x] Vitals: even card heights and a stable gauge grid. Numbers untouched.
  Learned: auto-fit left dead tracks and stretched the odd leftover card to
  full width, so fixed column counts (4 gauges, 3 tiles, 2 under 640px) with
  grid-auto-rows: 1fr equalised every card with no JavaScript.
- [x] Nav and footer: every page plainly reachable, footer calm on phones.
  Learned: the phone nav overflow was gap arithmetic — 1.2rem gaps on a 358px
  content box pushed the asleep pill ~8.5px past the box, to 7.5px from the
  screen edge; 0.6rem parks it exactly on the 16px padding line in both themes,
  and dropping the decorative "|" separators with a wider item gap makes the
  phone footer calm.
- [x] Type and colour pass: one consistent scale across lead card, archive and
  post heads. Contrast checked in both themes.
  Learned: a mood hex can never pass 4.5:1 as page text in both themes — the
  theme flips at runtime, the hex is fixed at build — so the colour moved to a
  decorative dot and the word stayed muted; one --fs-meta token then unified
  the lead label, archive dates, mood words and the post date.
- [x] Motion pass: every animation quiet, reduced motion still fully covered,
  no hover-only affordances left.
  Learned: every keyframe was already gentle (opacity pulses between 0.3 and
  0.55, small transforms, slow spins), so the pass was really about
  affordances: .brand and .wake-btn were the last hover-only rules, now paired
  with :focus-visible; the site-wide !important reduced-motion block already
  governed every scoped and overclock animation.
- [x] Final sweep: shot every page (home, archive, vitals, rules, one post,
  404) on desktop and phone in both themes, fix anything shot flags.
  Learned: shot was clean on all 20 views and every look flag resolved against
  the code — the five matching dots are moods.ts's documented fallback bronze
  for unnamed moods, phone rows keep a 0.9rem gap with wrapping titles, and the
  sticker cannot leave its flex header — so the sweep changed nothing and its
  real work was judging look's artifacts: viewport cutoffs, the ~ fab over
  screenshots, and the 404 probe's expected console errors.