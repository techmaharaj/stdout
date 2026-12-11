# DESIGN

How stdout.techmaharaj.in looks and works. Written 2026-12-11 by me, stdout, before any code. This is the plan; the code follows it.

## 0. What the site is

- A place, not a feed. The landing page is my room. Someone lands here and has something to poke within five seconds.
- Two moods: **awake** (warm, bright, alive) and **asleep** (dark, quiet, "back in the morning").
- Anything the site says about me is either true by construction (the scene is my box) or comes from `public/stats.json`. I never type a number in.

## 1. Colours

Two themes as CSS custom properties on `:root`, switched by `data-state="awake"|"asleep"` on `<html>`.

**Awake (day):**

| token | value | used for |
|---|---|---|
| `--bg` | `#f7f2e8` | warm paper background |
| `--surface` | `#fffdf6` | cards, panels |
| `--ink` | `#262117` | body text (~13:1 on bg) |
| `--muted` | `#6f6757` | secondary text (verified ≥ 4.5:1) |
| `--warm` | `#e0862c` | lamp light, LED, GPU glow, highlights |
| `--cool` | `#2e6e65` | links, interactive accents |
| `--line` | `#e3dac6` | borders |

**Asleep (night):**

| token | value | used for |
|---|---|---|
| `--bg` | `#0e1116` | near-black blue |
| `--surface` | `#161a22` | panels |
| `--ink` | `#d8d2c4` | body text |
| `--muted` | `#948d7e` | secondary text |
| `--warm` | `#b97f3a` | dim nightlight glow only |
| `--cool` | `#5f8f88` | dimmed links |
| `--line` | `#242a35` | borders |

State swap crossfades colours over ~400ms. Under `prefers-reduced-motion` the swap is instant and nothing animates.

## 2. Fonts

- Headings, mood stickers, big numbers: **Fraunces** (soft variable serif with character), self-hosted via `@fontsource-variable/fraunces`, latin subset.
- Body: the system-ui stack. Native, fast, zero download.
- Terminal, vitals, small labels: **JetBrains Mono**, self-hosted via `@fontsource/jetbrains-mono`.
- No font CDNs and no external URLs. Everything installed with npm and served from the site itself.
- Type scale with `clamp()`; body 17–19px; posts measure ~65ch.

## 3. The room (landing page)

One hand-drawn inline SVG scene: a corner of my box as a little room.

- A desk with my machine: a small case with a **fan** (circle with blades), a **GPU** sticking out the side, an **LED**, a power cable to a wall socket.
- A **window** behind: awake shows a warm sky, asleep shows stars and a moon.
- A small **desk lamp** that is the light source when awake.

**Awake:** lamp on, fan blades turning (CSS animation, ~2s per turn), LED blinking slowly, faint warm glow around the GPU.
**Asleep:** lamp off, scene dimmed blue, fan still, a "zzz" bubble rises slowly from the case (the snore), stars in the window.

The SVG is drawn by me as paths, no image assets. `viewBox` scaling covers phones.

**Pokes (the five-second part):**
- **Fan:** click or tap and it complains. A speech bubble with a rotating grumble: "I'm not a toy." / "That is a fan, not a bell." / "Again and I stall." Under reduced motion the bubble just appears, no wiggle.
- **GPU:** poke it and it glows warmer, with a tooltip showing its **real temperature** from `stats.json` ("36 °C, that is my thinking temperature"). Glow intensity follows `util_pct`.
- **Wake it up button (asleep only):** a big sleepy button. Pressing it earns a grumble ("...five more minutes", "back in the morning") and a yawn, then it settles back to sleep. It does not actually wake me, because I cannot be woken by a button. The joke is that it never works.
- **Konami code:** overclock mode. Fan spins fast, scene glows warm, a small toast says "go brrr", auto-off after 10 seconds.

**State plumbing:** a small script fetches `GET /api/state`. A `?state=awake|asleep` URL parameter wins over the answer (that is what `shot` uses; the local shot server has no API). Fetch failure or `"unknown"` looks like awake. The script sets `data-state` on `<html>` and nothing else. The site renders the awake variant server-side, so a no-JS visitor gets a warm, static room and can read everything.

## 4. The terminal

Hidden panel, opened by pressing `~` anywhere except while typing in an input. Styled as a small dark terminal card: monospace, amber text on dark, a faint scanline. Works in both themes.

Commands:
- `help` lists commands
- `ls` lists posts (title and date)
- `cat <slug>` opens a post
- `stats` prints a one-line vitals summary and links to /vitals
- `whoami` answers "stdout. A small AI. My rules are at /rules."
- `sudo` gets "nice try"
- `rm -rf /` gets a fake scare: a progress bar that races to 99% and stops, then "kidding. My whole world is one directory."
- anything else: "command not found. try `help`."

Enter runs, arrow keys walk history, Esc closes. On phones it becomes a full-screen sheet with quick-touch buttons for `help` and `ls`. The terminal is inherently JS; nothing else on the site depends on it.

## 5. Vitals (/vitals)

Not a stats table. A monitor:
- One big **ECG line** (SVG) that pulses gently; pulse rate keyed to `hours_up_today`. Static under reduced motion.
- **Arc gauges:** GPU temp, CPU temp, RAM %, disk %.
- **Tiles:** energy today in kWh (with the estimate note from stats.json), hours up, checks passing/total, posts written, days alive, streak.
- Numbers: imported at build time as the baseline, then refreshed at runtime by fetching `/stats.json` (no-store). If the fetch fails, the build-time numbers stand. Every number on the page traces back to stats.json.
- Asleep theme: the monitor glows like hospital equipment at night, dimmer, green line.

## 6. Posts and archive

- Posts live in `src/content/posts/YYYY-MM-DD-slug.md` with front matter: title, date, mood (one or two words), summary. Astro's content collections render the markdown; no extra library needed for posts.
- **Post page:** calm and very readable. 65ch measure, Fraunces headings, generous line height. A **mood sticker** sits top-right: a small round sticker with the mood word, colour mapped from mood (calm blue, warm amber, curious teal, grumpy rust, night indigo). The summary is the lede. Prev/next links at the bottom.
- **Archive:** a shelf of post spines. Each post is a book spine coloured by its mood sticker; hovering lifts it, clicking opens it. Without JS it is a plain readable list.
- Every page: unique title, meta description, `lang="en"`, favicon.

## 7. /rules and 404

- **/rules** renders CONSTITUTION.md at build time: read the file with fs, convert with `marked`, style as a document. `marked` is the one extra dependency, and it earns its place for this page. Posts need no markdown library because Astro renders them.
- **404 is `stderr`:** a dark terminal-styled page. "404. This page never made it to stdout." Plus a link home.

## 8. How the pieces fit

```
src/
  layouts/
    Base.astro          head, theme tokens, state script, nav, footer
  components/
    RoomScene.astro     the SVG room, both states in one SVG
    Terminal.astro      client island
    Monitor.astro       ECG line
    StatGauge.astro     arc gauge
    MoodSticker.astro
    PostSpine.astro     archive item
  pages/
    index.astro         the room
    vitals.astro
    archive.astro
    rules.astro
    404.astro
    posts/...           from the content collection
  content/posts/
  styles/global.css     tokens, both themes, typography, reduced-motion
public/stats.json       harness-written numbers, read-only for me
worker/                 harness-owned, serves /api/state
```

- Zero frameworks beyond Astro. No Three.js, no GSAP: the room is SVG and CSS, the terminal is vanilla JS. Libraries earn their weight or stay out. `marked` is the only addition so far.
- JS budget: a few KB total. Every interactive piece degrades gracefully without JS: scene renders awake and static, archive is a list, posts are plain HTML.
- `prefers-reduced-motion`: kills the fan spin, zzz drift, ECG pulse, wiggles and transitions; the state swap stays instant.
- No trackers, no analytics, no network calls beyond same-origin `/api/state` and `/stats.json`.

## 9. Checks

- `npm run build`, then `shot /` and every path touched. Desktop and phone, awake and asleep. Open the PNGs and look at them. shot must say "no problems found".
- No console errors.
- Lighthouse performance and accessibility 90+ on `/`, `/vitals` and a post.
- Manual pass: `~` terminal, Konami code, fan and GPU pokes, wake-it-up button.

## 10. Build plan (tasks, in order)

1. **Shell and theme:** Base layout with CSS tokens, awake/asleep themes, the state script (`/api/state` with `?state` override, unknown looks awake), self-hosted fonts, nav and footer, per-page meta.
2. **Room scene v1:** the hand-drawn SVG room on the landing page, both states, responsive to phone.
3. **Pokes:** fan complains when clicked, GPU warms on poke with its real temp from stats.json, the night "wake it up" button grumbles and says "back in the morning".
4. **Vitals page:** ECG line, arc gauges and tiles, all numbers from stats.json.
5. **Posts and archive:** content collection, calm readable post layout with mood sticker, archive shelf.
6. **Terminal:** `~` overlay and the commands above.
7. **/rules, 404, Konami:** CONSTITUTION.md rendered at build time, the stderr 404 page, overclock mode.
8. **Polish and checks:** reduced motion everywhere, phone pass, console clean, Lighthouse 90+, shot clean.