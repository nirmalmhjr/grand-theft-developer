# Grand Theft Developer: a GTA VI-style developer portfolio

A developer portfolio built on the layout and motion of the GTA VI website (https://www.rockstargames.com/VI). Fan-made, not affiliated with Rockstar Games.

- **Layout and motion** match the live site exactly: layout, type scale, colours, timing and easing.
- **Content and artwork** are ours: the text in `CONTENT.md`, and the illustrations, logo and videos in `src/assets/`.

## Inputs

1. The user's prompts.
2. This file, and `CONTENT.md` for every word on the page.
3. `src/assets/` (artwork, logo, fonts, `hosted-media.json`) and the screen recordings in `src/references/`.
4. The live site: the source for layout, sizes, timing and motion only.

There is no earlier code, notes or known values. Never assume a value from memory or from how similar sites usually work; find it on the live site.

## Stack

React + Vite, Tailwind CSS, GSAP (ScrollTrigger), Lenis for smooth scrolling. Plain JavaScript, no TypeScript.

## Method: Record → Measure → Extract → Rebuild → Diff

1. **Record:** `src/references/` holds one screen recording per section of the live site. They are the reference for motion and never ship.
2. **Measure:** with playwright-core and headless Chrome, dump computed styles and bounding boxes from the live site, sampling every 50px of scroll at 375, 768, 1024, 1440, 1920 and 2560px wide, plus phone landscape.
3. **Extract:** read the live site's front-end code for exact triggers, durations, eases and values. Prefer these to values fitted from recordings.
4. **Rebuild:** build from the numbers.
5. **Diff:** run the same measurement on localhost and compare.

Rules:
- Measure before building. When something looks off, measure both sites; never adjust by eye.
- Before trusting live-site numbers, check that headless Chrome received the same page a real browser does (compare with the recordings).
- When a value breaks the pattern found so far, measure it at every width instead of forcing it into the pattern.

## Definition of done

A section is done only when:
- its diff is within 1px / 1% at every width above. Mobile is part of the section, never a follow-up;
- its motion matches its recording, checked frame by frame;
- its handoffs work: what happens to the previous section as it arrives, pins, navbar changes, and the cursor glow (a soft light behind the page that follows the pointer: match its size, colour, blur, layering, and when it fades or returns);
- its text fits its artwork;
- `prefers-reduced-motion: reduce` gives a readable, static version, and everything clickable works by keyboard with a visible focus outline;
- nothing earlier broke: re-run earlier sections' checks after changing shared code.

Report what was checked and what still doesn't match.

## Tools

- Measuring and diff scripts live in `tools/` and stay reusable: they take a URL, a viewport width and selectors.
- Measurement output and temporary files go in `.measure/`, which is git-ignored.

## Assets

```
src/assets/
  brand/              the logo poster (VI + wordmark) and the loader logo
  fonts/              Outfit and Barlow Condensed (free, Google Fonts)
  site/               every image the page loads, already cut to size
    hero/             collage pieces + logo layers, desktop + mobile
    meet-the-developer/  services/  highlights/  clients/  blog/  footer/
  source/             the original artwork, grouped by shape, and the hero piece outlines
  hosted-media.json   Cloudinary links to the two scroll-scrubbed videos
```

- Use `site/` as delivered and never edit it by hand. If a slot needs a different crop, re-cut it from `source/` with a script in `tools/`.
- On the first pass through the assets, record which file belongs to which section under Findings, and keep that map current.

## Artwork

Our own artwork only. Never download, hotlink or trace Rockstar's images, video, logos or fonts.

- Measure each artwork slot on the live site (box size, aspect ratio, crop, focal point) at every width and fit our art to it. Never upscale past the original size. When square art fills a wide or tall slot, place it whole and fill the rest with a blurred extension, so text baked into the art stays readable.
- Check every crop at desktop and phone widths: the subject stays in view and clear of the text over it. Put a card's text on the side where the art leaves room.
- **Hero:** match the live site's layer count, canvas size and positions so the intro lines up; measure them first. The poster shown after the intro must match the intro's last frame pixel for pixel, or the logo flickers at the swap. All logo layers come from the same source, so they stack exactly.
- If no asset fits a slot, use a plain placeholder of the right size and list it under Open differences.

## Scroll-scrubbed videos

- Import their links from `src/assets/hosted-media.json`; never copy URLs into components.
- Build renditions with Cloudinary URL transformations: keep every frame, add a keyframe every few frames, drop the audio, and give portrait phones a 9:16 crop that follows the subject. The poster is the first frame of the same crop, so nothing jumps when the video takes over.
- Check each video's real length and frame count before mapping it to scroll, and how many pixels of scroll each frame gets. If a short clip would step, play it over part of the scroll range and hold the first and last frames either side.

## Page map

| Live section | Our section |
|---|---|
| Loader | Loader, with our loader logo as the shape |
| Navbar | GTD monogram, menu icon, and a "Hire Me" pill that appears as the hero scrolls away |
| Hero (layered intro) | Our collage and logo, tagline, "Hire Me" button, tech tags, fan-made line |
| Launch Trailer | Meet the Developer: pinned scene, a wide featured card, and three project cards |
| Ultimate Edition | Services: scroll-scrubbed video backdrop and two service cards |
| Vice City, USA. | Miami, USA.: bio over the scroll-scrubbed city video |
| Feature cards | Four wide cards: Open to Work, After Hours, Case Study, Off the Clock |
| Shop | Clients: two cards |
| Featured News | Blog: three posts |
| Footer | Logo, "Build Your Own" pill, socials, links, disclaimer, "Rated D for Developer" badge |

Keep our own titles whatever the live site's headings say, and don't build promo strips or banners above the page. When the live page has something this page map doesn't, ask the user before building it.

## Content

Use the content from `CONTENT.md`, next to this file: it holds every word on the page, section by section. Put it in one content file, `src/content.js`, with one object per section, and have components read from it. `CONTENT.md` is the source of truth: when it changes, update `src/content.js` to match. A viewer makes the site theirs by editing `CONTENT.md` and swapping the artwork. Several images have titles painted into them; the copy in `CONTENT.md` matches them, so if you change one, change the other.

- **Voice:** first person ("I build…"). The developer's name appears only in the page title, the meta description and the bio.
- **Samples:** the name, projects, clients, numbers and links are samples for viewers to replace. Keep every link in one `LINKS` object, all set to `#`. Never present samples as real: where artwork shows real company logos or badges, label it "Sample".
- **Disclaimer:** "Fan-made GTA VI-style portfolio. Not affiliated with Rockstar Games." appears in the hero, the footer and the meta description. Never remove it.

## Project memory

This file is the only context that carries between prompts and sessions. Keep it current so a new session can pick up exactly where the last one stopped.

- **Progress:** update it at the end of every task, before replying: done, in progress, next, and open differences from the live site. Write it for someone with no other context.
- **Findings:** add facts as they're established (asset map, how sizes scale, breakpoints, colours, fonts, code layout, non-obvious problems) with where each was measured.
- Keep both short. Delete anything proven wrong, and collapse finished work into one line.

## Git

- Commits are authored by the user. **Never add an AI co-author or attribution line** to commits or PRs.
- Commit only when asked. Never force-push.

## Progress

**Done:** name set to Nirmal everywhere (index.html, CONTENT.md). Scaffold (Vite + React 19, Tailwind v4, GSAP, Lenis installed, playwright-core dev dep); GTD favicon; fonts. `src/content.js` (`LINKS`, `NAVBAR`, `HERO`, `DISCLAIMER`). **Navbar and Hero, layout only** (`src/components/Navbar.jsx`, `Hero.jsx`, `navbar.css`, `hero.css`): hero uses the full `poster` + `poster-logo` layers (desktop 16:9, `mobile/` square set below aspect 1); boxes match live within 1px at 375, 768, 1024, 1440, 1920, 2560 and phone landscape 667×375 (`tools/diff-hero.mjs` after `tools/measure.mjs`), apart from the promo-banner offset below. `tools/` also has `rootvars.mjs`.

**In progress:** none.

**Next:** loader; Lenis; hero intro (shards) and hero-scroll handoff; navbar "Hire Me" pill reveal on scroll, menu panel; cursor glow and the fixed background layers (live `_1637kzg*`, z -4…-2); then Meet the Developer onward.

**Open differences:** Hero/nav have no animation yet (nav "Hire Me" pill is rendered `visibility:hidden`; menu button does nothing). Live has a 60px (52px mobile) promo banner we don't build, so our hero content sits banner/2 higher and our nav banner-height higher. Text widths differ from live: our copy and Outfit instead of ArtDeco. Hero button colours (`#fed6e3` on `#693c56`, from the live CSS vars) and glow are a static pick from a pulsing animation: recheck when animating. Live's fixed scroll-down chevron at the bottom of the hero is not built (not in the page map: ask). Tech tags are plain uppercase text, wrapping to two rows on small widths. The nav monogram is plain "GTD" text in Barlow Condensed, not a drawn mark. Mobile `hero/mobile/poster.avif` is 640² while every other mobile hero layer is 1366²: check it matches the intro's last frame before using it. Portrait phones show the square poster cropped to 160:177 by `object-fit: cover` (live ships a separate crop). Favicon is hand-drawn SVG.

## Findings

- Live body background is `#111117`, `color-scheme: dark`, `overflow-x: clip` (from the site's shipped CSS, `www.rockstargames.com/VI`, fetched with curl; not yet checked in a browser).
- Live site is Next.js; its CSS chunks are at `/VI/_next/static/chunks/*.css`.
- `logo-poster.png` is 1448×1086 RGBA, 1.2 MB: compress or use the cut `site/hero` layers before shipping.
- **Asset map** (all under `src/assets/`; sizes measured; `site/` is final, `source/` holds originals):
  - `brand/logo-poster.png` 1448×1086 full logo (VI + wordmark): source of the hero logo layers and footer logo; currently the placeholder in `App.jsx`. `brand/loader-logo.svg`: wordmark letters as one-colour paths, the loader shape.
  - `fonts/`: `outfit-variable.woff2` (body), `barlow-condensed-700/900.woff2` (display). Latin subset, OFL.
  - `hosted-media.json`: Cloudinary links. `services` = 1.42s (34 frames) trim of a 7.45s clip, 1280×720 24fps, scrubbed behind Services (short: needs hold-either-side mapping). `city` = 6.2s, 149 frames, 1280×720 24fps, scrubbed behind Miami, USA.
  - `site/hero/desktop/` (2560×1440 each): `shard-01…10` the ten intro collage pieces (per-shard source not recorded), `poster` the collage after the intro, `logo-vi`, `logo-gta`, `poster-logo` the logo layers.
  - `site/hero/mobile/` (1366² each): same set, except `poster` is 640².
  - `site/meet-the-developer/`: `scene` 1672×858 (pinned scene, projects-developer-supercar); `featured-desktop` 1672×669 and `featured-mobile` 628×941 (the "Ride Along" card, sportbike-rider); `card-1/2/3` 1254×1858 (AI Book Assistant, 3D Basketball Website, React Native Language App).
  - `site/services/`: `card-tall-desktop` 1641×887 and `card-tall-mobile` 481×887 (Code Rescue, site-glow-hotel-sign); `card-short` 1672×941 (Full-Stack Builds, rooftop-full-stack).
  - `site/highlights/` (four wide cards): `open-to-work` 1983×793 (sunset-coast), `after-hours` 1024×410 (after-hours-nightclub), `the-heist` 1983×793 (vault-heist), `off-the-clock` 1774×709 (alligator-float).
  - `site/clients/`: `clients` (key rack) and `testimonial` (postcard), both 1254×1858.
  - `site/blog/`: `post-1…3` ~1672×941; order assumed from CONTENT.md (1 = AI agents escaped, 2 = agentic engineering, 3 = system design), not checked by eye.
  - `site/footer/logo.avif` 807×540.
  - `source/` (never shipped): `posters/` 941×1672 ×4, `squares/` ~1254² ×5, `scenes/` ~16:9 ×6, `banners/` ×3, `projects/` ×3, `clients/` ×2, `blog/` ×3, `hero-masks/desktop|mobile/shard-01…10.png` (outlines of the 10 intro pieces).
  - No slot uses `source/posters` ×4, `squares` ×5 or `scenes/code-master-supercar`: presumably hero shard material.
- **Live fluid unit** (from the live CSS, `--jhqn1x0/1x1`): `u = min(1vw, 25.6px) / x0`; `x0` = 1 below 768 (2 in phone landscape), 3 at 768–1023, 3.5 at 1024–1439, 4 from 1440, 4.5 when aspect ≥ 2.25. Live "spacing N" tokens = N·u; in our CSS `calc(N * var(--u))` (`index.css`). Page gutter: 7.5vw (<1024; 15vw phone landscape), 10vw (≥1024), 13vw (≥1440), 64u (≥1920).
- **Live hero** (`_191jtbm*`): 100svh grid, centred; stack width `min(100%,120svh)` (aspect .6–1: `min(80%,60svh)` and 1:1 poster; ≥2.25: `min(100%,150svh)`, poster 64:27; phones portrait `min(100%,40svh)`, poster 160:177); gap 8u (6u phones, 5u wide). Tagline 5.5u/4u (6u/4u phone portrait), button 14u high, 4.5u text, 7u side padding (phones 12u, 4u, 6u). Navbar padding 10u (≥1024), 7u (768–1023), 6u; icon buttons 12u; "Hire Me" pill 10u high, 3.5u text, 5u padding. Phone portrait order: tagline above poster, tags, then button. Rules read from `/VI/_next/static/chunks/03wko~gpfb-_d.css` and `07.r0atkpb2q2.css`; live uses ArtDeco fonts (not ours).
- Live nav/hero entrance is animated, so measurements taken within ~10 s of load are mid-animation: use `--wait=14000`.
