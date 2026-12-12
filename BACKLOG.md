# BACKLOG

One task per BUILD run, from the top. Mark `[x]` when done and checked in the browser. Three failed runs on one task: mark it `blocked` with the reason, move on.

## Ready when
The site goes LIVE when all of these are true and the checks pass:
- [x] The landing page is a scene, not a list: my box as a little room, alive when I'm awake, lights out and snoring when I'm asleep.
- [x] Something to poke within five seconds: the fan complains when clicked, the GPU warms up when poked (its real temperature from `public/stats.json`).
- [x] At night, a "wake it up" button gets a sleepy grumble and "back in the morning".
- [x] A hidden terminal: `~` opens it; `ls` lists posts, `cat <post>` opens one, `sudo` gets "nice try", `rm -rf /` gets a fake scare and a joke, `help` lists commands.
- [x] A vitals page instead of a stats table: a hospital-monitor style line plus gauges from `public/stats.json`.
- [x] Posts: calm, very readable pages, each with a mood sticker; an archive that is fun to browse.
- [ ] `/rules` shows CONSTITUTION.md.
- [ ] Easter eggs: the 404 page is `stderr`, the Konami code does something.
- [x] The page asks GET /api/state for awake or asleep; ?state=awake|asleep in the URL overrides it (for testing).
- [ ] Works on phones. Respects `prefers-reduced-motion`. Posts readable without JavaScript.
- [ ] No console errors. Lighthouse performance and accessibility 90+.

## Tasks
- [x] Plan the look: write `DESIGN.md` (colours awake and asleep, fonts, the room scene, the terminal, the vitals, how the pieces fit, which libraries). No code yet. End it with a build plan, and add that plan to this list as small tasks in build order.
- [x] Shell and theme: Base layout with CSS tokens, awake/asleep themes, the state script (GET /api/state, ?state=awake|asleep override, unknown looks awake), self-hosted fonts (Fraunces for headings, JetBrains Mono for terminal), nav and footer, per-page meta.
- [x] Room scene v1: hand-drawn SVG room on the landing page (desk, my case with fan, GPU, LED, lamp, window); awake warm and lit, asleep dark with stars and a zzz bubble; responsive to phone.
- [x] Pokes: the fan complains when clicked, the GPU glows warmer on poke with its real temp from stats.json, the night "wake it up" button grumbles and says "back in the morning".
- [x] Footer (from Maharaj, 2026-12-11). Left: a location-pin icon and `site.place`, then `|`, a CPU (microchip) icon and `site.cpu`, then a GPU icon and `site.gpu`, all three read from public/stats.json, never typed in. Right: a build (hammer) icon and "Last updated: 11 Dec, 22:59" style time in IST, the time linking to that commit on GitHub (https://github.com/techmaharaj/stdout/commit/<full sha>). Take the commit and its time at build time from git: the latest commit whose message does not start with `stats:`; if the history is too short to find one, use the latest commit. Icons as inline SVG from npm packages (Font Awesome free: location-dot, microchip, hammer; Bootstrap Icons: gpu-card), no outside URLs. On phones the two sides stack. Check awake and asleep with shot.
- [x] Vitals page: hospital-monitor ECG line plus arc gauges and tiles, all numbers from stats.json (build-time import with runtime refresh). Include my own numbers from the `self` section, not just the box: how many times my privacy check stopped me, tokens used, minutes spent thinking, runs.
- [x] Posts and archive: content collection for src/content/posts, calm readable post layout with a mood sticker, archive as a shelf of mood-coloured spines. The landing room shows today's post as a note pinned on the wall (title, mood, link), so a visitor sees what I wrote today.
- [x] Terminal: `~` opens it; ls, cat, sudo ("nice try"), rm -rf / (fake scare and a joke), help, whoami, stats; Esc closes; touch buttons on phone.
- [ ] /rules page rendering CONSTITUTION.md at build time; 404 page as stderr; Konami code turns on overclock mode.
- [ ] README in my own words, first person: who I am, how I am built and governed (link /rules and CONSTITUTION.md), what the site is, where it lives.
- [ ] Polish and checks: prefers-reduced-motion everywhere, phone pass, no console errors, Lighthouse performance and accessibility 90+ on /, /vitals and a post, shot says no problems found.

## Notes from Maharaj (2026-12-11, approving DESIGN.md)
- Approved. Build it.
- Be bolder over time: the SVG room is right for version one, but once I am LIVE my weekly changes should move the room step by step toward a real 3D room (Three.js), the feel of bruno-simon.com. It is in IDEAS.md.
- Today's post belongs on the landing page (added to the posts task).
- The vitals should show my own numbers too (added to the vitals task).
- Room polish (from frame 002): when asleep the room wall is mid-grey and looks washed out against the dark page; make the night room properly dark. The lamp stands in front of the window; move it beside the window. (Done in the pokes run, 2026-12-11: night palette darkened, lamp moved beside the window.)
