# Pranjal Patel — Portfolio

A responsive, editorial portfolio built with HTML, CSS, vanilla JavaScript and Canvas. GitHub Pages compatible; no runtime framework, build process or backend required.

## Run locally

Use Node 20+ for tests and Python 3 for the development server:

```sh
npm start
# http://localhost:3000
```

Or run `python3 -m http.server 3000` from this directory. Use a web server, not `file://`, because the site uses JavaScript modules.

## Initial release

- Professional homepage, role filters and five public projects (UniWell is deferred until original documentation is supplied).
- Four persistent themes; accessible native dialogs; keyboard command terminal.
- Lazy-loaded, original Canvas runner with frame-rate-independent physics, fair randomized obstacles, pause/restart, optional sound/fullscreen, local best and voluntary local nickname records.
- Optional aggregate usage counts are off by default and stay on the device.
- No fabricated screenshots, live project links, results, analytics or contact details.
- `admin.html` is an explicitly unconfigured owner-area notice. It is **not** a login or a functioning dashboard. Shared leaderboard, authenticated owner dashboard and remote analytics are deferred until a backend is securely deployed.

## Publish with GitHub Pages

Review and merge the development branch when ready. In repository **Settings → Pages**, select **Deploy from a branch**, the intended branch (normally `main`) and `/ (root)`, then save. `.nojekyll` is included. The expected project route is `/Pranjal-Patel-Portfolio/`; every internal asset and page URL is relative. This change does not enable Pages or merge itself.

If you use a custom domain, configure it in GitHub before adding `CNAME`. Add the verified production canonical URL and `og:url` metadata only after the final URL is known. Add a real, owned social sharing image and `og:image` URL if desired; no fabricated preview image is shipped.

## Personal information and assets

Edit `js/config.js`:

- `profile.email`: your verified professional email. Empty hides the email link.
- `profile.resume`: e.g. `assets/documents/pranjal-patel-resume.pdf`. Upload the actual PDF first. Empty opens a professional-background dialog with experience and LinkedIn links. A configured PDF opens in a new tab and exposes a download link. Keep the label **Resume**, without an accent.
- `profile.photo`: optional real photo such as `assets/images/pranjal-patel.webp`. It appears in About; failed image loading removes it. Empty preserves the typographic layout.
- Each project's `screenshot`, `mobileScreenshot`, `video`, `github` and `live` values: add only verified paths/URLs. Paths are relative to the repository root. Empty links do not render. Unavailable evidence is hidden. See `docs/ASSETS-NEEDED.md` for the consolidated file checklist and gallery/code/video/document configuration.

Use optimized WebP/AVIF images (ideally below 250 KB), meaningful alt text in `js/app.js` and real project evidence. The supplied editorial art is explicitly identified as conceptual, not screenshots. Thrill Pass has separate desktop and mobile slots. Large videos should use a verified external video link.

Edit `index.html` for bio, work, dates, education and skills. Case study content is static in `projects/*.html`. Skills differentiate evidenced hands-on work from coursework/additional learning rather than inventing proficiency. Refine those categories once exact experience is verified. Add certificate images and exact dates within the education section; do not substitute invented dates. Update the project filters' `data-roles` when adding work.

## Themes

Base theme tokens live in `css/styles.css`; the approved layout and exact default palette are refined in `css/editorial.css`. The root variables define the default porcelain/cobalt palette. `[data-theme="chrome"]`, `creative` and `graphic` override fonts, button geometry, decoration and component surfaces. Theme selection persists as `pp:theme`. `js/theme-init.js` applies it before first paint; `js/app.js` handles selection and reset. Preserve text contrast and focus indicators when editing.

Typography uses locally hosted Latin WOFF2 files for Manrope, DM Sans and Playfair Display, with system fallbacks. Their SIL Open Font Licenses are included in `assets/fonts/`. No third-party font requests are made. Add additional language subsets if your content needs them.

## Terminal

Toolbar or **Alt+K** opens it. `help` lists commands. Use Up/Down to recall history. Only a hardcoded command map runs; input is rendered with `textContent`, never `eval`, HTML injection or shell execution. Escape and `exit` close the native dialog and return focus.

## The Internship Run

Expand the playground within Selected work or use the toolbar/`play` command. Opening does not start play. Start, Up Arrow or a tap on the canvas begins a run; Up Arrow, tap or the visible Jump button jumps. Space remains an optional alternative, never a required combination. **P** while the canvas is focused pauses/resumes. Visible controls support keyboard and touch. Sound starts muted. Enabling it unlocks Web Audio on the click/tap and plays a confirmation chime; the UI reflects actual context availability. Fullscreen is progressive enhancement.

`game/physics.js` has the simulation; `game/runner.js` handles drawing, input and records. A requestAnimationFrame loop uses elapsed seconds and fixed substeps for collision checks. Speed grows from 250 to 440 virtual pixels/sec (360 on compact screens). Obstacle intervals never drop below 1.25 sec, over twice the roughly 0.61 sec jump arc. Landing input is buffered for 100ms. `game/pose.js` provides an authored, interpolated gait and two-bone leg geometry; `game/audio.js` handles jump, milestone and collision audio. Three background layers and the ground move at different speeds, with continuous tile identities. Canvas resolution follows device pixel ratio (capped at 2). Reduced motion disables decorative parallax; the essential game animation runs only after an explicit start. Closing the game, opening a modal or hiding the browser tab pauses it. Returning never resumes automatically.

`pp:best` and up to ten voluntary nickname records (`pp:records`) stay in localStorage. These are personal convenience records, **not trusted competitive scores**. Clear them in the game or delete all portfolio storage in footer privacy settings. If storage is blocked, the site remains usable but persistence may not work.

## Supabase and owner access

Read [docs/SUPABASE.md](docs/SUPABASE.md). The draft schema defaults to denying anonymous access, and the browser contains no Supabase client, credentials or network submission code. A secure server, authentication, explicit consent, score verification and rate limiting must be implemented before enabling shared features. Never add service-role keys, passwords, private credentials or private analytics to this static repository.

## Validation

```sh
npm ci
npm test
# Start the server separately, then:
npm run test:browser
npm run test:a11y
npm run test:mobile
```

Browser tests use `/usr/bin/chromium`; set `CHROMIUM_PATH` if yours is elsewhere. Playwright is a development-only dependency. Screenshots are saved to ignored `test-results/`.

See [docs/TESTING.md](docs/TESTING.md) for scope and limitations. Assets should also be checked after the real Resume, email and project links are added.

## Structure

```text
index.html            Homepage
projects/             Six static case study pages
css/styles.css        Responsive layout and four themes
js/config.js          Personal details and project evidence configuration
js/app.js             Navigation, dialogs, filtering, terminal, consent
js/storage.js         Defensive local storage and opt-in local counts
js/theme-init.js      Early theme application
game/                 Lazy Canvas game and pure physics
assets/               Favicon; locations for real photos, screenshots, Resume
privacy.html          Public privacy notice
admin.html            Disabled owner-area notice
docs/                Testing and secure future integration guidance
tests/                Physics and browser checks
```
