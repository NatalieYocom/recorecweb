# RecoRec: Project Info

What this project is, how it should look, and what it should say. Coding rules and file locations are in `GEMINI.md`.

## Project

**RecoRec** is a Rec Room revival. This repo is its public website: the front door for the community. Players should land here and immediately feel the brand: sharp, fast, confident.

- **Name:** RecoRec (written exactly like that: capital R, capital R, no space)
- **What it is:** a fan-made community revival of Rec Room
- **This repo:** a one-page website with links to the Discord and Downloads
- **Tone:** confident, punchy, a little playful. Short sentences. No corporate filler.

### Confirmed facts (the only facts you may use in copy)

- **Version:** RecoRec revives Rec Room as it was in 2026, before the shutdown.
- **What players can do:** everything they could do before the shutdown, including making rooms, creating clubs and events, and making custom shirts and cosmetics.
- **Status:** alpha. Testing is only being rolled out to select people right now. It is **not** open to everyone yet.
- **Planned platforms (once fully released):** Pico, Quest, PC, and iOS/Android. These are planned, not available today.
- **Downloads page:** contains the download links for each platform, and nothing else.
- **Discord:** where announcements and game status updates are posted.

### Copy rules

- Use only the confirmed facts above. Don't invent release dates, features, player counts, staff names, version numbers, or anything else.
- Never imply the game is publicly available, fully released, or playable on every platform today. Say "alpha" and "planned" where it matters.
- Don't say "grab a build and jump in", "kept focused and fast", or "Live Front Door". Those were invented and are not true to the project.
- **No `TODO` text or placeholder copy may appear on the page.** If a detail isn't in the confirmed facts, leave it out instead of adding a placeholder.
- Keep copy short. Prefer one sentence per card.

### Suggested copy (use as written or tighten, don't expand with new claims)

- **Hero eyebrow:** Community Revival
- **Hero pitch:** Rec Room, back in 2026. Build rooms, run clubs, make cosmetics. Now in alpha.
- **Status label (accent strip):** Alpha // Select testers
- **Card 1, Revival:** The 2026 Rec Room experience, brought back by the community. Rooms, clubs, events, custom shirts and cosmetics.
- **Card 2, Downloads:** Download links for every platform live here. Planned for Pico, Quest, PC, and iOS/Android.
- **Card 3, Discord:** Announcements and game status updates are posted in the Discord.
- **Alpha notice (near the hero buttons):** Alpha testing is currently limited to select people.

## Site structure (only this, nothing else)

A single-page site. Do not add any other pages or sections to the nav.

| Nav item | Type | Destination |
|---|---|---|
| Homepage | Page | `index.html` |
| Discord | External link | https://discord.gg/aS4rDKTWVq |
| Downloads | External link | https://reco-status.edgeone.dev/ |

- Discord and Downloads are links out, not pages. Open them in a new tab with `target="_blank"` and `rel="noopener noreferrer"`.
- The homepage has a hero (logo, one-line pitch, alpha notice, calls to action), a short status strip, and three highlight cards (Revival, Downloads, Discord) using the suggested copy above. The calls to action are Discord and Downloads, using the exact URLs above.
- Downloads leads to the page with per-platform download links. Discord is where announcements and game status updates live. Describe them that way and no other way.
- Do **not** create About, Join, Community, FAQ, or any other page unless asked.
- The only links on the site are the homepage, the Discord invite, and the Downloads page. Don't add social links or other URLs without asking.

## Legal

RecoRec is **NOT AFFILIATED WITH REC ROOM** in any way. This must be stated clearly in the site footer on the homepage, in readable text (not tiny or low contrast), using this wording:

> © 2026 RecoRec. RecoRec is an independent, fan-made project and is **NOT AFFILIATED WITH, ENDORSED BY, OR CONNECTED TO REC ROOM** or Rec Room Inc. in any way. "Rec Room" is a trademark of its respective owner and is used only to describe what this project is a revival of.

- The footer notice is required. Never remove it or shrink it.
- `<meta name="description">` and Open Graph text must not imply an official relationship.
- Never use wording like "official", "from the makers of", or anything that suggests Rec Room endorses RecoRec.
- Don't copy official Rec Room branding, text, or assets. Only use the assets listed below. If something looks like it might be copied from the original game, flag it.

## Design

**Feel: sharp.** Hard edges, tight spacing, high contrast, precise alignment. Nothing soft, bubbly, or blurry. When in doubt, cut the corner instead of rounding it.

### Colors

| Role | Value | Use |
|---|---|---|
| Background | `#050505` | page background |
| Surface | `#0D0D0D` / `#141414` | cards, panels |
| Border | `#1F1F1F` | hairlines, dividers |
| Brand green | `#00E800` | primary accent, buttons, highlights, logo |
| Green bright | `#2BFF2B` | hover / glow (use sparingly) |
| Green dark | `#00A800` | pressed states, secondary accents |
| Text | `#F2F2F2` | body copy |
| Text muted | `#8A8A8A` | captions, secondary text |

Green is the only accent color. No other hues unless asked. Body text contrast must stay WCAG AA or better.

### Shape language

- **Border radius: 0.** No rounded corners on buttons, cards, images, or inputs. (The logo itself has rounded corners; leave the logo as is.)
- Use **angled / clipped corners** via `clip-path: polygon(...)` for buttons, cards, and section edges. Keep the cut size consistent (for example 12px) across the site.
- Thin 1px borders, hard offset shadows or flat green edge lines instead of soft blurry shadows. Glow is allowed only as a tight, subtle effect on hover.
- Diagonal section dividers are welcome. Angle should roughly match the tilted pattern in the background asset.

### Typography

- Headings: a bold, tight, geometric sans, uppercase, with tight letter-spacing. The `RECO REC` text in the animated name asset is a good reference for the weight and feel.
- Body: a clean readable sans.
- Small labels and tags: uppercase, wide letter-spacing, small size.

### Motion

- Fast and snappy: 120 to 200ms, `ease-out` or stepped easing. No slow floaty fades or bouncy springs.
- Hover states: hard color swaps, slide-in underlines, clipped-corner shifts.
- Keep animated GIFs to one or two spots per page at most. Too much motion kills the sharp feel.

## Assets

Don't edit, recolor, redraw, or "improve" the logo.

| File | What it is | How to use it |
|---|---|---|
| `main_logo_transparent.png` | RecoRec logo: bright green rounded square with a smile-face mark. 1254x1254 square with generous transparent padding around the mark | Nav logo, hero, favicon source. Crop the padding with CSS (`object-fit` / `object-position`) or have it exported tighter. Never stretch or recolor |
| `reconameanim.gif` | Animated scrolling wall of white `RECO REC •` text on a **solid black** background (not transparent). 400x225, loops. It wipes in and out | Texture or marquee-style accent. Because it is black, blend it with `mix-blend-mode: screen` or `lighten` over dark sections, or display it in a framed black panel. Never on a light background |
| `AnimatedBackground_green_gradient_1.gif` | Muted green gradient with a tilted tiled pattern of the logo mark. 400x225, loops | Hero or section background. It is small, so use `background-size: cover` and darken it with a black overlay (about 60 to 75% opacity) so text stays readable and it doesn't clash with the neon green |

- The GIFs are low resolution (400x225). Don't display them at native size full-width without treating them (overlay, scale, tiling). Tell me if they look blurry and better versions can be provided.
- Generate a favicon set from the logo (16, 32, 180, 512). If you can't produce image files, say exactly what's needed instead of faking it.
- Meaningful `alt` text on images. Decorative backgrounds get `alt=""` or are applied via CSS.
