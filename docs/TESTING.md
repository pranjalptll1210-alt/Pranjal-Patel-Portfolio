# Verification report

Tested in Chromium on the Cloud Linux environment, December 10, 2026. The repository started at `9013929f64ee9a1d2471e4cead5c863eb0b1eea2` with only a README. Implementation is on `feat/editorial-portfolio`.

## Automated checks

- `npm test`: three physics tests covering jump height/landing at 30, 60 and 120 fps, no double-jump, collision and clearance, paused simulation, obstacle spacing and speed cap.
- `npm run test:browser`: homepage navigation, honest missing-Resume dialog, role filters, all four themes and persistence, all predefined terminal commands and command history, safe text rendering, lazy game launch, jump/start/pause/resume/restart/close, collision/game-over, best-score persistence, voluntary nickname records, privacy opt-in/withdrawal/deletion, all six case-study pages, local asset/link/anchor checks, widths 320/390/768/1024/1440 and reduced-motion behavior. No uncaught page errors.
- `npm run test:a11y`: axe WCAG 2 A/AA and 2.1 AA rules on all themes at 390 and 1440 pixels, all four dialogs, all project pages, privacy and disabled owner area. Zero automated violations or browser console errors.
- `npm run test:mobile`: touch-mode start/jump/pause, expanded-game accessibility, simulated hidden-document visibility handler and storage-denied fallback. Game continues without persistence when localStorage is unavailable.
- `git diff --check`: whitespace check.

## Visual review

Desktop and mobile screenshots were reviewed. Fixed missing glyphs by using SVG arrows, moved typography to local licensed WOFF2 files, corrected a terminal focus-restoration conflict, improved the skills layout and adapted the game’s canvas width for a correctly proportioned mobile runner. Theme variants change fonts, buttons, borders and decoration as well as palette. Actual project visuals are designated editorial illustrations, with separate slots for real screenshots.

Selected screenshots are in `docs/screenshots/`. Automated runs also write full-page captures and theme/game captures to ignored `test-results/`.

## Limits

Automated accessibility scans do not replace screen-reader or human usability testing. No physical iOS/Android device, Safari or Firefox was tested. Sound playback was not listened to and native mobile fullscreen support varies; fullscreen is hidden when unsupported. The visibility handler was exercised with a simulated hidden-document event, rather than a physical device lock. No production GitHub Pages deployment was performed.

No real Resume, email, photograph, certificates, project screenshots, project repository URLs or live demos were supplied; configured placeholders were tested, but those future assets must be verified when added. Existing supplied GitHub/LinkedIn profile URLs are preserved; external service availability is outside the local link test.

Supabase schema, server-side validation, rate limiting and owner authentication are documentation and a draft migration only. They were not deployed or tested against a real backend. The shared leaderboard and authenticated owner dashboard remain disabled with no private data or credentials in the client.
