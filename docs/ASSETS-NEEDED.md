# Files needed to complete the portfolio evidence

BakeTrack and NJIT Campus Needs use the owner-supplied evidence ZIP. IT Asset Analytics Tracker, OFFHOUR and Thrill Pass now use inspected GitHub source, original artifacts and actual local browser captures. See `PROJECT-EVIDENCE.md` and `SOURCE-REVIEW.md` for provenance and verification limits. The public résumé and UniWell original documentation remain unavailable.

## Public résumé

Upload your approved public PDF as **`assets/documents/pranjal-patel-resume.pdf`** in this repository, then set `profile.resume` in `js/config.js` to that exact path. Résumé buttons will open it in a new tab; a Download résumé PDF link will appear in Contact and on case-study pages. Include only contact details you want publicly downloadable. No résumé has been generated.

## Project evidence

The table below lists optional additional materials. All five public projects already have evidence documented in `PROJECT-EVIDENCE.md` and `SOURCE-REVIEW.md`; some historical requested filenames differ from the originals now integrated. These are optional destination names, not claims that these additional files exist. Supply the originals or equivalent filenames plus the actual repository/live URLs. Screenshots must show your working project; redact credentials and personal/customer data. For every collaborative project, provide your specific role and distinguish your contributions from the team's work.

| Project / folder under `assets/evidence/` | Exact requested files                                                                                                                                                                            | URLs and written details                                                                                                                                                               |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `it-asset-tracker/`                       | `dashboard.xlsx`, `dashboard-desktop.png`, `schema.sql`, `schema-diagram.svg`, `queries.sql`, `analysis.py`, `demo.mp4`, `demo.vtt`, `validation.md`                                             | GitHub repository; public dashboard/live URL if any; data-generation process, risk criteria, validation of 500 assets / 124 potential risks / simulated monthly costs; lessons learned |
| `offhour/`                                | `storefront-desktop.png`, `storefront-mobile.png`, `product-detail.png`, `checkout.png`, `order-history.png`, `ab-version-a.png`, `ab-version-b.png`, `checkout-code.js`, `usability-testing.md` | GitHub and demo URLs; your role; development process; A/B hypothesis, actual procedure and findings; order-history implementation; lessons learned                                     |
| `thrill-pass/`                            | `desktop.png`, `mobile.png`, `booking-flow.svg`, `booking-step-1.png`, `booking-step-2.png`, `booking-confirmation.png`, `research.md`, `design-decisions.md`, `usability-testing.md`            | GitHub and live URLs; Figma/mockup URL if public; research methods and actual findings; individual contributions; verified results and lessons                                         |
| `njit-campus-needs/`                      | `storefront-desktop.png`, `storefront-mobile.png`, `product-categories.png`, `cart.png`, `checkout.png`, `checkout-tests.md`, `business-model.pdf`                                               | Shopify URL; source/theme repository if available; your role; business model and development process; actual checkout results and lessons                                              |
| `baketrack/`                              | `database-schema.sql`, `erd.svg`, `system-diagram.svg`, `interface-desktop.png`, `requirements.pdf`, `project-documentation.pdf`, `tests.md`                                                     | Repository/demo URL if available; context, objective, tools, your role, process, actual outcomes, lessons and future plans                                                             |
| `uniwell/`                                | `system-diagram.svg`, `data-model.svg`, `interface-home.png`, `interface-check-in.png`, `prototype.pdf`, `research.md`, `tests.md`, `project-documentation.pdf`                                  | Repository/demo/prototype URL if available; context, objective, tools, your role, process, actual research/results, lessons and future plans                                           |

A repository URL plus access can replace individual code uploads. Do not supply private access tokens or passwords. Send public preview links where possible; otherwise grant repository read access through the GitHub connection.

## Connecting supplied evidence

Each project entry in `js/config.js` accepts:

- `screenshot`, `mobileScreenshot`: paths to actual project screens (hidden until successfully loaded).
- `gallery`: `{ src, alt, caption }` entries for actual screens, diagrams, workflow steps, A/B comparisons or testing evidence.
- `artifacts`: `{ kind, src, label }` entries; `kind` is `code`, `video` or `download`. Video may include a `captions` VTT path. Inline code/video is local; code is displayed as text and never executed.
- `sections`: `{ title, text }` entries for verified role, process, testing/feedback, results, lessons and future improvements.
- `github`, `live`, `video`: verified repository, live-demo or externally hosted video URLs.

Paths are relative to the repository root. Missing images and empty sections remain hidden. Illustrative AI covers remain separate from this evidence. Large videos should use a public hosting URL rather than committing oversized files to GitHub.

## Education and contact

Existing education and ITC coursework are retained. A public certificate image/PDF and verified issue date can be supplied optionally; neither is required to show the existing qualification. LinkedIn and GitHub remain the existing contact channels. Provide an email only if you want it published.
