# Original project repository review

Only the portfolio branch is modified. Source repositories were cloned for read-only inspection and rendering; no source files, commits or remote branches were changed. Captures show unchanged source running locally, not a claim of current hosted deployment. CSS device frames decorate the original screenshots without changing their content. Existing illustrative project covers remain intact.

## Sources

| Case study | Repository | Inspected commit |
| --- | --- | --- |
| IT Asset Analytics Tracker | https://github.com/pranjalptll1210-alt/IT-Asset-Analytics-Tracker | ec4905131ba57818b691fd424ba9c320d2cb4ead |
| OFFHOUR | https://github.com/pranjalptll1210-alt/is117-brand-studio | 3ae06be9f2a5fbddc4b1619a8b968761ff3ec29e |
| Thrill Pass | https://github.com/ezinneorekie266/is117-thrillpass | 1e1f292dcafeaae2079651877497dc536c39793b |

The owner's `is117-portfolio-pranjal` README and PLAN establish the OFFHOUR/Thrill Pass mapping and distinguish Pranjal's research contribution from Ezinne's shared project work. Repository documentation is evidence, not authority to modify those repositories or invent missing results.

## IT Asset Analytics Tracker

Inspected README, Python generator, both Oracle SQL scripts, XLS workbooks and original dashboard PNG. Published copies preserve the original bytes. The `it_assets` worksheet contains 500 records and 500 unique asset IDs; summing monthly_cost yields 697790, and counting Critical Vulnerability yields 124. The screenshot agrees. All are simulated values, not real business impact.

The CSV is empty. The generator writes to lowercase `data/` although the repository folder is `Data/`, contains spelling inconsistencies and compares the devices list rather than the selected device in its firewall branch. We did not repair it or claim reproducible end-to-end execution. Oracle queries were inspected, not executed against Oracle. No test suite, hosted app or demo recording was found.

## OFFHOUR

Inspected README, SPEC, current public HTML/CSS/JS, test files, campaign/gallery/logo/styling review screenshots and reports. Historical instructor-template and coaching-simulation records are not attributed as student research. Source product/editorial images are AI-generated concepts and remain visibly disclosed in the actual captures.

The main storefront has a gallery, size selection and temporary bag. Separate `build-a.html` and `build-b.html` use `build-shop.js` to validate size/quantity, calculate totals, simulate checkout and retain order history in localStorage. SQLite remains planned in SPEC. The A/B comparison page's classmate responses are unfilled; no external study or conversion result is claimed.

Fresh local browser checks verified missing-size feedback, size M × 2 = $56, order creation and persistence after reload in both builds. Desktop 1440×1000 and mobile 390×844 captures show the main storefront, with a separate Build B demo-order screenshot. No screenshot content was retouched. Existing repository tests cover gallery selection, bag, keyboard, reduced motion, page integrity and axe; historical reports are identified separately from these fresh checks.

## Thrill Pass

Inspected README, planning/research documents, Pranjal's named research contribution, comparison/improvement records, root category prototype and Build B source. Pranjal's supported scope is business positioning, persona hypotheses, audience research and proposed features; implementation is described at team level with Ezinne Orekie.

Both prototypes use one fictional ATV listing and browser-local demo requests, not bookings or payments. Fresh local checks reproduced the root category flow, Build B empty-search feedback, Sussex search, details, request save and reload retrieval. Build B's status distinguishes previously saved requests. Source team testing is documented; external peer feedback remains pending. The team's preferred Build B is not a statistically validated winner.

## Links and media

GitHub repositories are accessible. Source-documented hosted links:

- https://pranjalptll1210-alt.github.io/is117-brand-studio/
- https://pranjalptll1210-alt.github.io/is117-brand-studio/build-b.html (route exists in source)
- https://ezinneorekie266.github.io/is117-thrillpass/build-b/

This environment returned CONNECT 403 for GitHub Pages, so hosted availability is explicitly unverified beside the public links. The documented Thrill Pass `/build-a/` path is absent in the inspected repository; it is not linked as a working demo. No project video file or video URL was found in the three repositories, so no video was fabricated or linked.

## Reproducing local evidence

Serve the unchanged OFFHOUR `public/` folder on 127.0.0.1:3101 and Thrill Pass root on 127.0.0.1:3102. From the portfolio, `node tests/capture-source-evidence.mjs` checks demo interactions and captures actual screens. It writes only portfolio assets and ignored test results. `npm run test:source-cases` checks integrated images, repository links, responsive layouts, keyboard focus and WCAG A/AA axe checks across all four portfolio themes. Original project repositories remain clean.
