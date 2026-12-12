# DESIGN.md — Portfolio redesign

Direction A — Editorial, with motion. This file describes the Figma design so it can be built in code.

- Figma file: https://www.figma.com/design/WHvyfrFplyp9DuWoprWfuf
- Layout to build: page **Directions**, frame **Direction A — Editorial · Desktop 1440** (node `3:2`)
- Motion: page **A — Motion** (node `16:2`): scenes `16:3` hero, `16:41` about, `16:56` work, `39:51` experience, `16:104` contact, spec board `20:6`
- Content source: `linkedin-data.md`; screenshots in `projects/<folder>/`

Other frames in the file (B, C, the unslopped A′–C′, D–G) are explorations and are not to be built.

---

## 1. Character

Editorial and quiet. A warm paper background, large serif headlines mixed with italic, small mono labels, and one hot orange accent. The projects are the richest part of the page; everything around them stays plain.

## 2. Tokens

### Color

| Token | Hex | Use |
|---|---|---|
| `paper` | `#F3EFE7` | Page background; text on dark |
| `paper-2` | `#E9E3D8` | Toolbox section background |
| `paper-3` | `#E4DED2` | Project thumbnail panel |
| `ink` | `#141414` | Primary text, Contact background, dark buttons |
| `ink-muted` | `#6B655C` | Secondary text, mono labels, meta |
| `ink-faint` | `#9A948A` | Placeholders and footer text on dark |
| `accent` | `#FF6B3D` | Skills strip, project subtitles, "Pathirana." full stop, italic contact words, Send button |
| `line` | `ink` at 30% | Section and row dividers |
| `line-soft` | `ink` at 10% | Screenshot hairline, pills |
| `line-dark` | `paper` at 20–35% | Dividers and input underlines on Contact |

`#6B665E` appears on a few nodes in Figma; treat it as `ink-muted`.

### Type

Three families: **Instrument Serif** (Google Fonts), **Geist** and **Geist Mono** (Vercel, also on Google Fonts).

| Role | Font | Size / line-height / tracking |
|---|---|---|
| Hero name | Instrument Serif Regular, second line Italic | 220 / 88% / −3% |
| Section title | Instrument Serif Regular | 120 / 95% / −2% |
| Project title | Instrument Serif Regular | 72 / 100% / −1% |
| Skills strip | Instrument Serif Italic (slashes Regular) | 56 / 100% |
| About statement | Instrument Serif Regular | 48 / 115% |
| Compact project title | Instrument Serif Regular | 48 / 100% / −1% |
| Timeline and Toolbox item | Instrument Serif Regular | 40 / 110% |
| Logo | Instrument Serif Regular | 30 |
| Contact headline | Instrument Serif, mixed Regular and Italic | 132 |
| Hero intro | Geist Regular | 22 / 140% |
| Body | Geist Regular | 18 / 145–150% |
| Email link | Geist Medium | 28 |
| Project subtitle, links | Geist Medium | 16, subtitle in `accent` |
| Nav | Geist Medium | 15 |
| Tag pill | Geist Regular | 13 |
| Footer | Geist Regular / Medium | 14 |
| Button | Geist SemiBold | 16 |
| Section label, eyebrow | Geist Mono Regular | 13 / +4% |
| Fact and group labels | Geist Mono Regular, uppercase | 12 / +4% |
| Project number | Geist Mono Regular | 14 |

Mono labels are written in uppercase in the content (`NOW`, `EDUCATION`); section labels use the `(02) — Projects` pattern.

### Space and shape

- Frame width 1440, side margins 80, content width 1280.
- Section padding top/bottom: Hero 72/80, About 140/140, Work 40/140, Experience 120/120, Toolbox 120/120, Contact 140/64.
- Section title block to content: 56. About columns: 80. Project row: padding 40/40, columns `80 | fill | 520`, gap 48.
- Radius: pills and buttons 999, project screenshot 10, thumbnail panel 6. The hero photo has no frame or radius.
- Shadow (screenshot only): `0 12px 32px rgba(20,18,13,0.18)`.
- Button: padding 16 × 28, `accent` fill, `ink` text. Résumé button in the nav: `ink` fill, `paper` text.
- Pill: padding 7 × 14, 1px `line-soft` border.

## 3. Page structure

Sections in order (Figma node ids in brackets).

### Nav `3:3`
Logo "Matheesha P." left. Links: About, Work, Experience, Toolbox, Contact. Dark pill button "Résumé ↗" (links to the CV PDF already in the repo).

### Hero `3:12`
- Eyebrow (mono, orange dot): `SOFTWARE ENGINEER INTERN — SALA ENTERPRISES · COLOMBO`
- Name on two lines: "Matheesha" / *"Pathirana"* with an orange full stop.
- Hero photo: the transparent cutout from the old portfolio (`src/assets/5ef74198ad67c718c91b9a78597a8cedd15a1624.png`), 460 × 500, right-aligned and standing on the hero divider so the cut edge of the jacket meets the line. It sits behind the divider. The earlier round portrait (`550f01c…png`) is hidden in Figma (node `3:20`), not deleted.
- Motion: the photo rises 40px and fades in, 0.6–1.8s, ease-out-expo (replaces the portrait scale-in).
- Divider, then intro: "Software engineering student and intern, building back-end systems, APIs and the products that sit on top of them." with "Scroll ↓" on the right.

### Skills strip `3:26`
Full-width orange band, an infinite marquee: TypeScript / React / Node.js / PostgreSQL / Prisma / Java / Python.

### About `3:40` — (01)
Statement: "I like the parts of software nobody sees — the APIs, the data, the logic that keeps everything running. Right now I build them as an intern at Sala Enterprises."
Three facts separated by a top rule:

| Label | Value |
|---|---|
| NOW | Software Engineer Intern at Sala Enterprises, since July 2026 |
| STUDYING | BSc Computer Software Engineering, University of Bedfordshire |
| FOCUS | Back-end engineering, API design, databases and system design |

### Work `3:54` — (02) "Selected work"
Eight project rows. Each row: number, title, orange subtitle, body, 2–3 tag pills, link, and a 520 × 390 thumbnail.

| # | Project | Subtitle | Tags | Link | Image |
|---|---|---|---|---|---|
| 01 | The Gatekeeper | Phishing awareness desk-simulator game | React, TypeScript, Security | https://gatekeeper.matheeshapathirana.dev | `projects/the-gatekeeper/05-inbox.png` |
| 02 | Cloudflared Tunnel GUI | Windows desktop app | Electron, React, TypeScript | https://github.com/matheeshapathirana/cloudflared-tunnel-gui | `projects/cloudflared-tunnel-gui/tunnels.png` |
| 03 | Sealpost | End-to-end encrypted file sharing | Workers, R2, D1 | https://sealpost.matheeshapathirana.dev | `projects/sealpost/04-share-page.png` |
| 04 | Linkbit | URL shortener & click analytics | Express, Prisma, PostgreSQL | https://linkbit.matheeshapathirana.dev | `projects/linkbit/01-dashboard.png` |
| 05 | Flixer | Android movie & TV discovery app | Java, Android | https://github.com/matheeshapathirana/Flixer | `projects/flixer/thumbnail.png` (three phone screens) |
| 06 | Track n Go | Logistics management system | Java, Swing, MySQL | https://github.com/matheeshapathirana/track-n-go | `projects/track-n-go/1795166872160.jpg` |
| 07 | DeskShop | Online stationery store | PHP, MySQL, CSS | https://deskshop.matheeshapathirana.dev | `projects/deskshop/1795156151224.jpg` |
| 08 | Thisara Ukas | Pawn shop management system · team project | React, TypeScript | — | `projects/thisara-ukas/1795166571020.jpg` |

Project body copy is in the Figma rows; copy it from there.

**Screenshot thumbnails** (01–04, 06–08): a `paper-3` panel 520 × 390 with the screenshot as a 520 × 325 app window, radius 10, `line-soft` hairline and the shadow above, inset at (44, 52) so it bleeds off the right edge. Row 05 is a full-bleed composite of three phone screens on `panel`.

### Experience `26:52` — (03) "Work & education"
Two groups, each a mono label in a 240px left column and a list of rows with a top rule. Row: date (mono, 200px) | title (serif 40) / org (Geist 16, muted) / optional description.

- **WORK:** JUL 2026 — NOW · Software Engineer Intern · Sala Enterprises · Colombo · Full-time, on-site · "Web and API development."
- **EDUCATION:**
  - SEP 2026 — 2027 · BSc Computer Software Engineering · University of Bedfordshire · in progress
  - JUN 2024 — JUN 2026 · Higher National Diploma in IT · SLIIT City UNI
  - JUL 2023 — JUN 2024 · Foundation degree in IT · SLIIT City UNI

Certifications and school entries are deliberately left out.

### Toolbox `3:101` — (04) "What I build with"
`paper-2` background, four columns of serif 40 items under mono labels:

| LANGUAGES | BACK-END | DATA | APPS & TOOLS |
|---|---|---|---|
| TypeScript, JavaScript, Java, Python, PHP | Node.js, Express, REST APIs, WebSockets | PostgreSQL, Prisma, MySQL, Cloudflare D1 & R2 | React, Electron, Android, Git |

### Contact `3:124` — (05)
`ink` background. Left: headline "Let's build" / *"something special."* (italic lines in `accent`), email `pathiranamatheesha@gmail.com ↗`, then three detail columns under a rule:

| BASED IN | INTERESTED IN | ELSEWHERE |
|---|---|---|
| Colombo, Sri Lanka · GMT+5:30 | Back-end & full-stack engineering roles | GitHub ↗ · LinkedIn ↗ |

Right: form with underline inputs (Your name, Email, How can I help?) and an orange "Send message →" button.
Footer: © year, links GitHub, LinkedIn, X, Discord, Reddit, Facebook (use the URLs already in `src/App.tsx`), "Back to top ↑".

## 4. Motion

Stack: React + Motion (motion.dev) for reveals, Lenis for smooth scroll (lerp 1.1).

### Tokens

| Token | Value | Use |
|---|---|---|
| `ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Every entrance |
| `ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Dividers, scroll cue |
| `duration.fast` | 0.4s | Hover, opacity |
| `duration.base` | 0.8s | Rises, reveals |
| `duration.slow` | 1.2s | Headline staggers, image settle |
| `stagger` | 0.04s per letter · 0.08s per word · 0.12s per block | |

### Page load

| Element | Motion |
|---|---|
| Nav | Fade + 16px drop, 0–0.8s |
| Name | Letters rise 120px from a clipped line; "Matheesha" at 0.3s, "Pathirana" at 0.5s |
| Hero photo | Fade in, rise 40px, 0.6–1.8s |
| Divider | Draws out from the centre, 1.1–2.1s |
| Intro line | Line-by-line rise at 1.5s |
| Skills strip | Fades in at 1.8s, then marquee left, 40s per loop, pauses on hover |
| Scroll cue | 6px bob after 2.3s |

### On scroll

| Element | Motion |
|---|---|
| Section label | Fade + 24px slide from the left |
| About statement | Words brighten from 12% to full opacity, scrubbed to scroll |
| Fact cards, timeline rows | Rise 40px, 0.15s apart |
| Section titles | Letters rise from a clipped line |
| Project image | Fade in, scale 1.15 → 1 |
| Project text | Number, title, copy, tags rise 24px, 0.12s apart |
| Contact headline | Words rise 60px while an 8px blur clears |
| Form fields | Rise 24px, 0.12s apart, then the divider draws |

### Interaction

- Links: underline draws left to right, 0.4s.
- Buttons: background shift, arrow nudges 4px right.
- Project rows: image scales to 1.03 on hover; cursor shows "View".
- Optional cursor dot that grows over links (desktop only).

### Reduced motion
With `prefers-reduced-motion`: no movement, only 0.2s fades; the marquee stops; Lenis off.

## 5. Not designed yet

- Mobile (390px) layout.
- Project case-study pages.

## 6. Open questions

- DeskShop repo: LinkedIn lists `github.com/matheeshapathirana/Deskshop`, while `src/App.tsx` links `DeskShop-WAD-Assignment`.
- Availability wording for the Contact "Interested in" column.
