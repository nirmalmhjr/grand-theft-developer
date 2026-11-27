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
| Vice City, USA. | Kathmandu, Nepal.: bio over the scroll-scrubbed city video |
| Feature cards | Four wide cards: Open to Work, After Hours, Case Study, Off the Clock |
| Shop | Clients: two cards |
| Featured News | Blog: three posts |
| Footer | Logo, "Build Your Own" pill, socials, links, disclaimer, "Rated D for Developer" badge |
| (none) | "More projects" strip under the project row, and the `/projects/` page (user request, our own design) |
| (none) | Career Mode (stats + jobs as missions) after the wide cards, and a Contact block before the footer (user request, our own design) |
| (none) | `/about/` (character profile) and `/blog/` + `/blog/<slug>/` (MDX posts) pages (user request, our own design) |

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

**Done:** name set to Nirmal everywhere. Scaffold (Vite + React 19, Tailwind v4, GSAP, Lenis installed, playwright-core). `src/content.js`. Navbar and Hero layout (boxes within 1px of live at 375, 768, 1024, 1440, 1920, 2560, phone landscape; `tools/diff-hero.mjs`). **Loader and hero intro** (`Loader.jsx`, `Background.jsx`, `lib/intro.js`, `lib/heroAssets.js`): loader shows until fonts and all hero images are loaded (15 s timeout), finishes its current sweep, then the intro starts behind its fade (logo 1 s, overlay 1.3 s); 12 layers flown in on a canvas; poster + logo fade in over the canvas at the end (0.5 s), canvas removed, scroll unlocked; page background (base, overlay, pointer-following cursor light) built; hero button pulse and hover (dims collage, squeezes light). Reduced motion: loader leaves at once, hero shows its final state, no pulse. **Scroll, Meet the Developer, Services** (`lib/scroll.js` Lenis + ScrollTrigger as live; hero exit + navbar pill in `Hero.jsx`; `MeetDeveloper.jsx`, `Services.jsx`, shared `Card.jsx`; `lib/art.js`, `lib/media.js`): hero pins 100svh, scales to .9 (.85 phones) and fades (poster/tagline 50–120, logo 50–180 of 180); pill fades in at poster `top top-=40%`; scene pinned with scale 1.2→1 / 1.05→.9, fades, cursor-light handoffs; featured card + 3 project cards (swipeable row with dot pager below 1280); services video pinned and scrubbed, two cards. At 1440×900 opacities, scales, pins and boxes equal live at every sampled scroll; card/section boxes within 1px at 1440/1920/2560 and 768/1024 above the cards section (checked with `tools/scroll-shots.mjs`, `tools/measure.mjs`). Reduced motion: no Lenis, pin or fades, static scene and still video poster, pill appears by scroll position.

**Kathmandu, Highlights, Clients, Blog, Footer** (`Kathmandu.jsx`, `Highlights.jsx`, `Clients.jsx`, `Blog.jsx`, `Shelf.jsx`, `Footer.jsx`, shared `Carousel.jsx`; the Meet projects row now uses the same Carousel): the city video is scrubbed over the whole pin (149 frames, ~20px each at 1440); pin, fade, mask, text gradient/brightness and light handoffs equal live at 1440 (`tools/kt-scroll.mjs`). Layout boxes (`tools/diff-lower.mjs`) are within 1px of live at 375, 768, 1024, 1440, 1920, 2560 for the Kathmandu title, the wide cards (768+), client cards, blog cards and footer logo; the carousel behaves as live (clients: 2 cards from 768, swipeable + pager on phones; blog: 3 from 768; projects: 3 from 1280, 2 from 768). Reduced motion: Kathmandu is a still banner plus text, nothing pins.

**Projects** (user request, 2026-11-25; our own design, not on live; data from the old portfolio `~/Javascript/portfolio`, `features/projects/constants/projects.ts`): Meet project row shows Plex Bit, Paradise Hills, Galli Maps as full-page screenshots that scroll on hover/focus (7 s `cubic-bezier(.45,0,.3,1)`, back 1.2 s), "Hover to scroll" pill (mouse only), real links in new tabs (`Card` props `shot`, `hint`, `tech`, `external`, `status`, `zoom`, `extra`; `useCardMotion` hook shared). "More projects" strip under the row (`MoreProjects.jsx`). Second Vite page `projects/index.html` → `src/projects.jsx` → `src/pages/ProjectsApp.jsx` + `projects.css`: header with section chips (Lenis scroll, 120px nav room), 2 featured cards (browser window + contribution meters), 6 shot cards, "launching soon" strip, 4 learning builds, 2-step timeline of 5 small builds ending at the first job, then the shared Contact block. All copy in `PROJECTS` in `content.js` (MEET.projects picks from it). Screenshots: `site/projects/*.avif` from `tools/cut-projects.py`. Checked at 375/768/1440 (+1024 for the row): text fits, no horizontal overflow, hover, keyboard order, reduced motion (no reveals, still screenshots), `vite build` emits both pages; `/projects` redirects to `/projects/` in dev/preview. Text on the new page has px floors (`max(14px, …u)`) so tablets stay readable.

**Real content, Career, Contact, About, Blog** (user request, 2026-11-25; our own design; content from the old portfolio `~/Javascript/portfolio`, `features/profile/constants/profile.ts`, `configs/site.ts`, `content/blog/*.mdx`): `LINKS` now real (GitHub, LinkedIn, mailto, `/Nirmal-Maharjan-Resume.pdf` copied from the old site's generated PDF, `/about/`, `/blog/`; "Hire Me" → `#contact` on every page, Lenis `anchors: true` glides to it). Services card 1 → "Redesigns That Glow" (its art says "Your Site Glows"); The Heist card → the Vue 3 rebuild post; footer socials GitHub/LinkedIn/Email, links Projects/About/Blog/Résumé. Home: `Career.jsx` (count-up stats, missions with stamps, prequel) after Highlights, `Contact.jsx` (pitch + in-game phone with live Kathmandu clock, copy email) after Blog; blog shelf reads the newest 3 posts. `PageShell.jsx` = frame of /projects, /about, /blog (background, navbar, Lenis, hash landing, Contact, footer; `#top` on its root). `/about/` (`AboutApp.jsx`, `about.css`): character card with portrait, stats, story, strengths, missions, ledger, loadout, education. `/blog/` (`BlogApp.jsx`, `blog-page.css`): tag filter (`?tag=`), featured + grid; post view with progress bar, sticky contents (≥1280), Shiki code, "Keep Reading", 404 state. Shared styles `components/kit.css`. Checked at 1440/768/375: no console errors, no horizontal overflow (code blocks scroll), reduced motion shows everything, keyboard reaches every contact control with the outline, "Hire Me" lands #contact at 0px, `vite build` emits all pages + one per post.

**About code card, menu, navbar, footer** (user request, 2026-11-25): /about/ header shows `CodeCard.jsx` (the old site's `nirmal.ts` card, lines built from `ABOUT.code`; types itself in with GSAP stepped clip-path, ~3 s, caret blinks after) instead of the portrait (removed). Menu icon opens `Menu.jsx`: a side sheet from the right (user rejected a full-page menu; width min(100vw − 88px, side + 120u, side + 520px), links' right edge on the menu icon, satin gradient + slow sheen, links 11u (phones 10u), only the five links), dimmed/blurred page behind closes it on click, "Hire Me" pill hidden while open, `aria-current` page, Esc/links close, focus trapped and returned, Lenis stopped via `lockScroll`; Contact/Home-on-same-page glide after close via `scrollAfterMenu`). Closing has its own timeline (not the opening reversed, whose expo ease held the sheet still then snapped): sheet out 0.55 s `power3.inOut` from the click, icon morphs back over the same time, pill fades back in its last 0.3 s (`nav--closing`, set from the click via Navbar `phase`); checked by sampling every 50 ms (`.measure/menu-close*.mjs`) on home (pill shown and hidden), /projects/ and reduced motion. Navbar sides follow the page gutter (deviation from live, user request). Footer: logo + tagline left, links + socials right, hairline, copyright/disclaimer (phones: centred stack). Checked at 1440/768/375: nav logo/icon edges = content edges (±1px), menu focus/Esc/backdrop close, home Contact glide lands at 0, no console errors.

**Scene art updated** (user request, 2026-11-26): user repainted the text in `source/scenes/projects-developer-supercar.png` and `rooftop-full-stack.png`; `scene.avif` and `card-short.avif` re-cut with the new `tools/cut-scenes.py`. Hero pieces desktop 03/05/08 ("Frontend Developer" text) came back from an outside editor flattened (2048×1152, no alpha, 03 regenerated with black strips), which drew black boxes in the intro and misaligned the layers; rebuilt with `tools/place-hero-pieces.py` (2560×1440 RGBA cut with `hero-masks`, desktop poster = old poster + all pieces, mobile 02 + mobile poster from the new 03). Checked: intro mid-flight shows no boxes; last canvas frame vs poster diff 12.6 (1440) / 26.0 (390), the old assets give 13.6 / 25.5.

**Load speed on phones** (user report, 2026-11-27: slow first screen, lag into Meet, cards loading late): home page media now loads in stages (`lib/release.js`, `holdMedia()` in `main.jsx`, released from `App.jsx`): hero art + fonts → other pictures at loader fadeout → Services video at intro end → city video when Services' has arrived or within a screen of Kathmandu → lazy blog/strip/footer images switch to eager; reduced motion skips the videos. Video keyframe every 3 frames (`ki_0.125`, half the bytes). `ScrollTrigger.config({ ignoreMobileResize: true })` as live. Measured with `tools/perf.mjs` (390×844, 4G, CPU ×4): loader 7.2 → 4.9 s, hero art done 4.0 → 1.9 s, nothing blank while flick-scrolling, total 7.5 → 5.7 MB; desktop total 15.5 → 10.2 MB; videos seek to the page's frame on arrival, page heights unchanged, other pages unaffected (`.measure/release-check.mjs`). Not tested on a real phone.

**In progress:** none.

**Next:** nav "Hire Me" pill check; frame-by-frame motion check of the new sections against the recordings; scroll chevron (ask). Re-run `tools/scroll-shots.mjs`, `tools/diff-lower.mjs` and `tools/carousel-check.mjs` on live and ours after touching shared scroll or card code.

**Open differences:** *Career/Contact/About/Blog:* our own design, nothing to diff on live; adding Career and Contact made the page longer below Highlights only (sections above unchanged, but `tools/scroll-shots.mjs`/`diff-lower.mjs` not re-run against live); phone landscape not checked; the résumé PDF is a static copy (regenerate from the old site when it changes; it holds a phone number); `KATHMANDU.bio` says "two years", the stats say 1.8+; contact title/clock sizes chosen by eye. *Projects:* the screenshot cards, strip and /projects page are our own design (nothing to diff on live); `meet-the-developer/card-1…3.avif` are now unused; the old site's before/after compare slider (Plex Bit, Plexler) is not rebuilt (we show the "after" shot);  the strip makes the Meet cards block taller, so the cursor-light fade at the cards' end comes ~100px later (not re-measured against live); phone landscape not checked. *New sections:* **(1)** the user asked for "three wide cards"; `CONTENT.md` and the assets have four, so four are built (delete one entry in `HIGHLIGHTS.cards` in `content.js` if three is right). **(2)** The postcard art (`clients/testimonial`) has "Greetings from MIAMI" painted in, and `highlights/open-to-work` shows a Miami-style skyline; the copy says Kathmandu. Needs new art (not edited by hand). The key-rack art has a painted "Read Reviews" button that the card mask hides. **(3)** Bio text is shorter than live's (Outfit vs ArtDeco, our copy): bio block 40/28/32/106/62px shorter at 1440/768/1024/1920/2560. Phone wide cards differ in height from live (ours 431/449/488/431 vs live 441/417/399/399: longer copy, 3-line "The Heist" title). Clients art sits whole over a blurred copy of itself (not live's cover crop) so no painted text sits under ours. **(4)** Footer: pill/badge/social/links heights follow our shorter copy and fewer icons; social icons and the "D" rating badge are drawn by us (GitHub is a `</>` glyph, not the octocat); the logo is 144px (<1024), 162 (1024+), 180 (1920+), 198 (2560+) and the pill max width 880/1004/1118px at 1440/1920/2560 (read off live, not derived); footer, news title sizes and the phone news/clients text sizes are measured at 375/768/1440 only. **(5)** Footer pill and badge colours (border #ffffff2e, hairline #1f1f38) and the clients/highlights card colours are chosen by eye; not diffed. Kathmandu phone portrait uses the `g_auto` crop with the landscape fallback, like Services; phone landscape not checked for any new section. No keyboard-focus screenshot taken (links are plain anchors with the global focus outline). *Earlier:* The hero button does not fly into the navbar: live fades the nav pill in while the hero fades out, and so do we. Meet/Services text sizes lack live's viewport-height caps (`min(Nu, k·vh)`) on card text (only the scene title has them): differs on very short or ultrawide windows. Project card titles below 1280px use 12u/11u (live sizes not measured there). Phone portrait: not diffed against live below the pin (featured card height ~30px shorter, Services text taller: our copy is longer); phone landscape not checked. Portrait video crop (`g_auto`) was still "pending" on Cloudinary when checked: it falls back to the landscape file (object-position 45%) until ready. Fan-made hero line and scroll chevron unchanged. Phones show the scene art in its lower 80% over a blurred copy (live: plain cover crop) so the face clears the title. Video plays over 15–55% of the pin range (34 frames, ~27px each at 1440) and holds either side, eased by a 0.25 s follow. ArtDeco fonts differ (Outfit/Barlow Condensed), so text widths differ. **Deliberate deviations from live, to make the shards visible while they fly in (user request):** the loader overlay starts clearing 0.4 s after the logo starts to fade and takes 0.9 s with `cubic-bezier(.25,0,.5,1)` (live: after the logo, 1.3 s, `cubic-bezier(.4,0,.8,1)`, which hides the whole flight), and the dark silhouette on each piece lifts with `power2.out` (live: `power3.inOut`). Revert both (`Loader.jsx`, `REVEAL_EASE` in `lib/intro.js`) to match live exactly. Live has a promo banner (60px, 52px phones) we don't build: our hero sits banner/2 higher, nav banner higher. Intro timing is the live code's (verified against the recording and a headless recording of the live site: VI, GTA text and UI times agree within ~0.2 s, which is the measuring error with the loader overlay over the first second); no frame-exact diff was possible because the art differs. Layer-to-file mapping is by position (see Findings). The canvas's last frame and the poster differ at the purple gutters and edge resampling (mean ~10/255 inside the box); the poster is opaque over it so there is no pop, same as live. Sheen/glow canvas `filter: blur` needs Chrome/Firefox (Safari draws no glow, as live). Text widths differ from live (our copy, Outfit not ArtDeco). Fixed scroll-down chevron not built (not in the page map: ask). The menu is our own side sheet (live uses a full-page menu; user asked not to). Navbar sides sit on the page gutter, not live's 6u/7u/10u (user request). Loader mark is our wordmark at 40u wide (live: 24u square mark). Mobile `hero/mobile/poster.avif` is 640² (shards 1366²): final canvas frame vs poster differs more on phones (blurrier poster). Portrait phones show the square art cropped to 160:177. Favicon hand-drawn.

## Findings

- **Live scroll (read from hero chunk `17x5a5hn.copr.js`, scroll provider `0w7th.ik.p~8u.js`):** Lenis only when not touch: lerp .07 / wheel ×1.2 (trackpad), .09 / ×2 after a wheel event with |deltaY| ≥ 60; fed to ScrollTrigger, gsap ticker, lagSmoothing(0). Hero exit timeline (180 units over 100svh pin): root scale 1→.9 (.85 mobile) 0–100; poster/tagline/fan line alpha 50–120 power3.out; logo alpha 50–180; pointer-events none at 50. Launch Trailer (our Meet the Developer): scene = 135lvh tall, margin-top −65lvh, pinned from its top to the cards' top; bg scale 1.2→1, content 1.05→.9; enter timeline over +=100% (bg alpha power3.in, brightness .2→1, text 30–100, play 70–110); leave timeline cards `top bottom`→`top top`; cursor light .5→0 during enter, 0→.5 as cards approach, →0 at cards `bottom center-=40%`. Ultimate Edition (Services): same pin pattern, backdrop wrapper alpha/brightness over `top top+=25%`+100%, frame progress from `top top+=25%` to cards `top top`, cards sit after 135lvh margin; section rows `100lvh − 48u` + cards. Cards: scale .985→1 over first half of `top bottom`→`bottom top`; art parallax data-speed .97 (y ±1.5% of trigger distance, scale to cover). Card sizes in u: padding 13u, radius 7u (phones 8u, 3u), wide 5:2, tall 37:20, text max 92u, eyebrow 4.5u, titles 14u/17u, body 4–4.5u, pill 12u high. Project row: card aspect (w/h) .763/.767/.784/.74/.724/.758 at 375/768/1024/1440/1920/2560; gap 12/16/18/22.5/25/27.5px; 3 per view ≥1280, 2 from 768, 1 on phones; pager pill 12u high under it below 1280.
- **Pages:** Vite entries `index.html`, `projects/`, `about/`, `blog/` (`PAGES` in `vite.config.js`). The `pages` plugin there redirects `/about` → `/about/` (etc.) and serves `blog/index.html` for `/blog/<slug>/` in dev/preview; at build it writes `dist/blog/<slug>/index.html` per post with the post's title/description. Posts: `src/posts/*.mdx` compiled by `@mdx-js/rollup` (remark-gfm, remark-frontmatter, rehype-slug, `@shikijs/rehype` theme tokyo-night); front matter (+ `minutes` at 220 wpm) comes from the `virtual:posts` module so the home page doesn't load post bodies (`lib/posts.js`; bodies in `lib/postContent.js`, blog page only). Post class names are ours (`post-compare*`), not Tailwind. GSAP owns `transform` on revealed elements: CSS hover motion on them uses `rotate`/`translate` properties, or a CSS `transition: transform` freezes GSAP's tween at its start. The `.pill` base style lives in `navbar.css` (every page loads it). `Navbar` takes `homeHref` and `showPill`.
- **Section order/paint:** sections sit at `z-index:-1` above the fixed background layers, so only `html` paints the page colour (a body background would cover them; `index.html` inline style too). `main` has `isolation: isolate`, or the pointer hits `<main>` instead of those sections (Meet cards and hero button got no hover); the Services backdrop and its pin-spacer have `pointer-events: none` because they overlap the project row (paint unchanged, screenshot diff ≈0).
- **Live below Services** (hero chunk `17x5a5hn.copr.js` back-of-box; classes `n5j5p6*` Vice City, `_15id12y*` cards, `_82fiuk*` shop, `_10vlklc*`/`_1af9x9y*` news, `jjnta2*`/`_42pd8s2`/`vne2sz*` footer; measured at 375/768/1024/1279/1440/1920/2560): Vice City root margin-top −150lvh, grid rows `100lvh − 1.1·T − 6u | 1.1·T + 6u | min-content` (T = title 18u, phones 10u), wrapper pinned `top top` → text `top top` (scale 1→1.1 on the video), alpha 0→1 power3.in over `top top`+150% (phones 100%), then a radial mask closes up and alpha → 0 as the text climbs (`top-=90% bottom`, phones `-=150%`); text block margin-top 250lvh, title 18u/bio 10u (phones 10u/5u), line 1.1, bio row gap bio/1.5, gradient-clipped text (#99743d→…→#FEC497/#E9639B →…→#99C7FE/#D263E9) with brightness .8→1 over the text's pass. Cards: padding 16u/32u (phones 10u/20u), row gap 8u (phones 7u), 5:2. Shop/news: padding 16u (phones 10u), heading 8u (phones 6u), shop cards 6 of 12 columns at 768+ (aspect .840/.812/.898/.899/.929/.888/.960 at 375/768/1024/1279/1440/1920/2560), news 3 cards from 768, content-sized (16:9 picture + 8u-padded text, phones 6u), gaps as the project row; both are one-per-view carousels with a pager only below 768. Footer: padding 16u/32u, 8u between blocks, pill 6u×12u, 12u social buttons, 3u links, badge 48×72px + 3u text.
- Hosted video renditions (checked): `services` → 34 frames, 24fps, 1.4167 s; `city` → 149 frames, 6.21 s. Every-frame keyframes (`ki_0.04`) doubled the files (city 8.8 MB landscape / 2.9 MB portrait); `ki_0.125` gives 4.5 / 1.6 MB, `ki_0.25` 2.7 / 1.0 MB; `q_auto` changes nothing. A new transform answers 423 until Cloudinary has made it (seconds).
- Live calls `ScrollTrigger.config({ ignoreMobileResize: true, autoRefreshEvents: 'DOMContentLoaded,load' })` and `gsap.defaults({ ease: 'none', duration: 100 })` (chunk `0j0wkf7i2seuf.js`); we copy only `ignoreMobileResize`. Cloudinary wants `g_auto` in its own component (`ar_9:16,c_fill,g_auto/c_limit,w_720`).
- Tools: `tools/perf.mjs` (throttled phone/desktop load + scroll: loader time, bytes per file, frame times, blank images; run on `vite preview`), `tools/styles.mjs` (computed styles + boxes by selector), `tools/diff-lower.mjs` (live vs ours layout, sections below Services), `tools/kt-scroll.mjs` (Kathmandu pin/mask/tint at scroll offsets), `tools/kt-video.mjs`, `tools/carousel-check.mjs`, `tools/reduced-shots.mjs` (reduced-motion element shots), `tools/dom-tree.mjs` (outline of a live subtree), `tools/scroll-shots.mjs` (screenshots + element dumps at scroll stops).

- Live body background is `#111117`, `color-scheme: dark`, `overflow-x: clip` (from the site's shipped CSS, `www.rockstargames.com/VI`, fetched with curl; not yet checked in a browser).
- Live site is Next.js; its CSS chunks are at `/VI/_next/static/chunks/*.css`.
- `logo-poster.png` is 1448×1086 RGBA, 1.2 MB: compress or use the cut `site/hero` layers before shipping.
- **Asset map** (all under `src/assets/`; sizes measured; `site/` is final, `source/` holds originals):
  - `brand/logo-poster.png` 1448×1086 full logo (VI + wordmark): source of the hero logo layers and footer logo; currently the placeholder in `App.jsx`. `brand/loader-logo.svg`: wordmark letters as one-colour paths, the loader shape.
  - `fonts/`: `outfit-variable.woff2` (body), `barlow-condensed-700/900.woff2` (display). Latin subset, OFL.
  - `hosted-media.json`: Cloudinary links. `services` = 1.42s (34 frames) trim of a 7.45s clip, 1280×720 24fps, scrubbed behind Services (short: needs hold-either-side mapping). `city` = 6.2s, 149 frames, 1280×720 24fps, scrubbed behind Miami, USA.
  - `site/hero/desktop/` (2560×1440 each): `shard-01…10` the ten intro collage pieces (per-shard source not recorded), `poster` the collage after the intro, `logo-vi`, `logo-gta`, `poster-logo` the logo layers.
  - `site/hero/mobile/` (1366² each): same set, except `poster` is 640². Mobile pieces are re-crops of desktop ones (mobile 02 = desktop 03 ×0.809 at (388, 31)).
  - Every hero layer must stay full-frame RGBA (2560×1440 / 1366²): `lib/intro.js` sizes the canvas from shard-01. Edited pieces go in `source/hero-edits/<desktop|mobile>/` (with `poster-base.avif`, the poster before the edit) and are placed by `tools/place-hero-pieces.py`. The posters are the shards stacked (diff ~2/255), so rebuild them, never repaint them. The tiny logo-hole tile (shard-10) still shows the old "Full Stack" shirt (under the logo).
  - `site/projects/` (from `tools/cut-projects.py`, which also takes `--out=<folder>`): client full-page screenshots 1080×2025 (`plex-bit`, `paradise-hills`, `galli-maps`, `luxe`, `plexler`, `sierra`, `prabhu`, `meromenu`), learning builds 1200 wide (`devevents`, `macbook`, `zentry`, `amazon`), small builds 960×600 (`rps`, `black-jack`, `beatbox`, `tenzies`, `netflix`).
  - `site/meet-the-developer/`: `scene` 1672×858 (pinned scene, top 858 rows of projects-developer-supercar; re-cut with `tools/cut-scenes.py`, which also re-cuts `services/card-short` (whole rooftop-full-stack) and `featured-desktop` (rows 61–730 of sportbike-rider) after a source PNG changes); `featured-desktop` 1672×669 and `featured-mobile` 628×941 (the "Ride Along" card, sportbike-rider); `card-1/2/3` 1254×1858 (AI Book Assistant, 3D Basketball Website, React Native Language App).
  - `site/services/`: `card-tall-desktop` 1641×887 and `card-tall-mobile` 481×887 (Code Rescue, site-glow-hotel-sign); `card-short` 1672×941 (Full-Stack Builds, rooftop-full-stack).
  - `site/highlights/` (four wide cards): `open-to-work` 1983×793 (sunset-coast), `after-hours` 1024×410 (after-hours-nightclub), `the-heist` 1983×793 (vault-heist), `off-the-clock` 1774×709 (alligator-float).
  - `site/clients/`: `clients` (key rack, painted "Read Reviews" button) and `testimonial` (postcard, painted "MIAMI"), both 1254×1858 with a blurred bottom third for text.
  - `site/blog/<slug>.avif` 1672×1045: post covers, cut from the old site's `public/blog/*.jpg` (`tools/cut-projects.py --out=blog`); the sample `post-1…3` were removed.
  - `site/footer/logo.avif` 807×540.
  - `source/` (never shipped): `posters/` 941×1672 ×4, `squares/` ~1254² ×5, `scenes/` ~16:9 ×6, `banners/` ×3, `projects/` ×3, `clients/` ×2, `blog/` ×3, `hero-masks/desktop|mobile/shard-01…10.png` (outlines of the 10 intro pieces).
  - No slot uses `source/posters` ×4, `squares` ×5 or `scenes/code-master-supercar`: presumably hero shard material.
- **Live fluid unit** (from the live CSS, `--jhqn1x0/1x1`): `u = min(1vw, 25.6px) / x0`; `x0` = 1 below 768 (2 in phone landscape), 3 at 768–1023, 3.5 at 1024–1439, 4 from 1440, 4.5 when aspect ≥ 2.25. Live "spacing N" tokens = N·u; in our CSS `calc(N * var(--u))` (`index.css`). Page gutter: 7.5vw (<1024; 15vw phone landscape), 10vw (≥1024), 13vw (≥1440), 64u (≥1920).
- **Live hero** (`_191jtbm*`): 100svh grid, centred; stack width `min(100%,120svh)` (aspect .6–1: `min(80%,60svh)` and 1:1 poster; ≥2.25: `min(100%,150svh)`, poster 64:27; phones portrait `min(100%,40svh)`, poster 160:177); gap 8u (6u phones, 5u wide). Tagline 5.5u/4u (6u/4u phone portrait), button 14u high, 4.5u text, 7u side padding (phones 12u, 4u, 6u). Navbar padding 10u (≥1024), 7u (768–1023), 6u; icon buttons 12u; "Hire Me" pill 10u high, 3.5u text, 5u padding. Phone portrait order: tagline above poster, tags, then button. Rules read from `/VI/_next/static/chunks/03wko~gpfb-_d.css` and `07.r0atkpb2q2.css`; live uses ArtDeco fonts (not ours).
- Live nav/hero entrance is animated, so measurements taken within ~10 s of load are mid-animation: use `--wait=14000`. Zsh does not split `$var` args: pass them explicitly.
- **Live intro** (hero chunk `17x5a5hn.copr.js`, loader chunk `0y_m9hurv2.ed.js`, background chunk `09r8q0i68rj.7.js`; fetched from `/VI/_next/static/chunks/`): hero timeline paused until the loader emits "fadeout". Canvas (100vw × 150svh, centred on the poster box) draws 12 layers (9 shards, logo hole, VI, GTA) with perspective `5000/(5000+max(z,-4999))`; all values are in `src/lib/intro.js`. Timeline 2.6 s base, pieces' `z` from -4314…-13435 to 0 (power3.inOut), dark silhouette `reveal` lifts per piece, alpha .5 at .557 s then 1 at 2.6 s; VI fades in at 1.67 s with pink glow, GTA wipes in from the top (mask) with gold glow; stack scales 1.4286 → 1 over 3.53 s, fades in 1.3 s; button at 2.6 s (0.78 s), tagline/tags/nav at 2.6 s (1.5 s); poster crossfades in at ~4.14 s. Ultrawide has its own depth list and a 1.49 s GTA wipe. Loader: logo fades 1 s `cubic-bezier(.2,0,.8,1)`, overlay 1.3 s `cubic-bezier(.4,0,.8,1)`; sheen/colour loop 2.15 s; load timeout 15 s. Background layers z -4 base (`#0c0d1b`; gradient on touch), -3 light (150vmax radial `#1f1f38`, opacity .5, follows pointer 0.4 s linear, 1 over links/buttons), -2 overlay (`#0C0D1B` fading out 0.557→2.6 s).
- **Layer map** (our shard → live layer): desktop 01 heli, 02 j&l, 03 speedboat, 04 raul, 05 gal, 06 lambo, 07 gator, 08 boobie, 09 biker, 10 logo hole. Mobile 01 heli, 02 j&l, 03 biker, 04 gal, 05 raul, 06 logo hole, 07 gator, 08 lambo, 09 boobie, 10 speedboat. Logo layers have alpha: read them with Pillow (ffmpeg drops it). The VI layer has a dark hole where the GTA layer shows.
- Dev builds expose `window.__intro` (timeline) for `tools/intro-frames.mjs` (seek + screenshot), `tools/intro-swap.mjs` + `tools/swapdiff.py` (canvas vs poster diff), `tools/loader-shots.mjs`, `tools/record-page.mjs` + `tools/luma.py` (video timing). The recording `01-hero-intro.mp4` is from an older site version ("Coming November 19" copy) but its intro timings agree with the current code.
