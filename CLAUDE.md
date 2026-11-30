# describe-me — notes for AI assistants

Living component documentation generated from Vitest tests, in browser mode
or jsdom.
Read `docs/how-it-works.html` for the architecture, `STYLE.md` for how code is
written here and `docs/README.md` for how to write docs pages.
Follow STYLE.md even when it makes the code longer; the humans on this
project asked for light and visible structure.

The published packages are `@describe-me/core`, `@describe-me/react`,
`@describe-me/vitest` and `describe-me` — the last one is the CLI and viewer,
which lives in `packages/viewer`.

## Commands

```sh
pnpm install
pnpm build            # tsc for core, react, vitest and the viewer CLI
pnpm --filter describe-me typecheck   # viewer sources, after pnpm build
pnpm lint:fix         # eslint --fix + prettier --write (run before finishing)
pnpm lint && pnpm format:check
cd examples/react-browser && pnpm test          # 28 tests, browser mode
cd examples/react-jsdom && pnpm test          # 32 tests, jsdom (27 in the manifest)
cd examples/react-jsdom && pnpm check-styles  # which CSS survives a jsdom snapshot
cd examples/shadcn && pnpm test   # 16 tests, browser mode, Tailwind 4 and shadcn/ui
cd examples/shadcn && SHADCN_CHANGED=1 pnpm test   # the same tests with Button's default size lg and one new class on Badge, into node_modules/.describe-me-changed
cd examples/mui && pnpm test   # 7 tests, jsdom, Material UI with cssVariables
cd examples/mui && MUI_CLASSIC=1 pnpm test   # the same tests with the classic theme, without cssVariables, into node_modules/.describe-me-classic
cd examples/mui && MUI_THEME=off pnpm test   # the same tests with the classic theme and without foundations.theme, into node_modules/.describe-me-no-theme
pnpm check-manifest   # react-browser and react-jsdom in full with --require-fonts, shadcn and mui with --structure-only, the hover and focus states of frames, and the sidebar groups of react-browser, none in the other examples, after running every example's tests
pnpm check-style-store   # stylesheet chunking and GC, after pnpm build
pnpm check-asset-store   # CSS references, copied CSS, preview head, asset GC, machine paths in snapshots, error texts and `assetsMissing`, and the test server's URLs, the links of Vitest's page and the test ids that vitest-browser-react's render numbers in snapshots, after pnpm build
pnpm check-font-audit   # which font families count as missing, after pnpm build
pnpm check-vendor-fonts   # font vendoring in describe-me build, and of __base/ in build --base with a line for each directory, offline, after pnpm build
pnpm check-frame-timing   # frame compaction, renderFrame validation and when an interaction notes its gesture, after pnpm build
pnpm check-styled-components   # the tslib alias and setup warning for styled-components, after pnpm build
pnpm check-version-guard   # recorder protocol guard and manifest generator, after pnpm build
pnpm check-typescript   # the props reader with TypeScript 7, without TypeScript and when it throws, never failing the run, after pnpm build
pnpm check-act-parity   # act warnings with and without recording in examples/react-jsdom, after pnpm build
pnpm check-projects   # inline test.projects record and unmount, and one with extends: false keeps Testing Library's cleanup, on examples/react-jsdom with PROJECTS=1, after pnpm build and the jsdom example's tests
pnpm check-stories   # stories: 'all' / 'tagged' and the docs / no-docs tags, on examples/react-jsdom/stories, after pnpm build
pnpm check-sidebar-groups   # sidebar.groups on the built plugin and reporter: the option's errors, the first match, the * segment, the order of groups, stale fields and the empty-group warnings, after pnpm build
pnpm check-live   # every test of all four examples mounted in the live preview and in a static build served under a sub-path, the viewer's messages to the live page, the live page's background reports, Live in every example's viewer through describe-me dev from a plain link, and from an old live=1 link in react-browser, and the live fixtures of react-browser and react-jsdom under Vitest, in the live preview and in the static build, MSW's worker in react-jsdom's also through describe-me dev, in Chromium, after pnpm build and every example's tests
pnpm check-foundations   # foundations.json of all four examples (shadcn, MUI on CSS variables, with MUI_CLASSIC=1 and with MUI_THEME=off, react-jsdom with its theme, react-browser), the option, the CSS scan, the adapters and the error paths, and the Foundations view in Chromium on a static build of every output and of synthetic Chakra UI, type-style and Material UI copies: the design-system presets, the type styles composed from custom properties and from a plain theme module, the WCAG contrast of pairs, the token filter, the Material UI defaults, the Material UI setup hint and the note of the classic MUI frame on the dark canvas, after pnpm build and every example's tests
pnpm check-diff   # describe-me diff on synthetic data directories (nothing changed, an added and a removed step, CSS-only and DOM changes, a state change, added, removed and moved tests, props, versions and runs before 0.5, the errors, --out and the summary, the comment's length, Markdown safety and the usage), --shots on synthetic data (its flags, a missing Playwright or Chromium, nothing to render without Playwright, the three groups, --max-shots and --width, a frame that does not render, a font that does not load, an id that is no safe file name and nothing left behind), every frame of the four examples rendered twice against a copy with renamed snapshots, and shadcn against its SHADCN_CHANGED=1 run with and without --shots, and the comment of pnpm changes-comment (a section per example, the images it shows, the length with attachment URLs, nothing changed, a missing report and more than 50 images), and the comment step of changes.yml in bash against a stub gh (no token, its failure checks, the three rules, the deletes and which PNGs it attaches), build --base on synthetic data (__base/ with the project id, __data/changes.json as diff --out writes it, the meta, nothing without --base also with DESCRIBE_ME_BASE set, and a missing manifest that leaves --out alone), and dev --base --no-live (the computed /__data/changes.json, /__base, the meta, a changes.json in the data directory that does not win, the report, an open viewer's header and the Before side of a fresh one after the base manifest changes, 404 before the current run has a manifest, 404 with one warning per state for a base snapshot and then a base manifest that are gone, no meta without --base, and a missing base manifest), after pnpm build, every example's tests and installing Chromium for react-browser, with bash and jq
pnpm changes-comment <dir> [--run-url <url>]   # the comment of changes.yml: the describe-me diff --out directories of the four examples in <dir> merged into <dir>/comment/changes.md with the images it shows, after pnpm build
pnpm measure-output   # snapshot files vs distinct DOMs, CSS weight
cd examples/react-browser && pnpm bench:micro   # capture cost by DOM size
cd examples/react-jsdom && pnpm bench:micro     # the same in jsdom, plus the naming lookup
cd examples/react-browser && pnpm bench:macro   # plugin and recording cost, interleaved variants
cd examples/react-jsdom && pnpm bench:macro     # the same in jsdom, plus the switched-off plugin parts
cd examples/react-browser && pnpm docs:build    # static site → docs-dist/
pnpm check-docs       # docs/ pages: skeleton, tokens, links, deep links, code samples, README links and the shape of the package READMEs, after every example's tests
pnpm site:build       # docs/ plus the four example viewers with Live, and the changes viewer examples/shadcn-changes/, for which it records shadcn with SHADCN_CHANGED=1 and builds it with --base on the default run → site/ [--no-vendor-fonts], after pnpm build and every example's tests
pnpm site:serve       # serve site/ at http://localhost:6060/ [--port n]
pnpm site             # site:build, then site:serve
pnpm check-site       # no file of the site names the checkout or the home directory, docs.css applies, every viewer loads, the four viewers without a base (no changes.json or __base/ request, no mark, filter, chip or Before / After switch, and #changed=1, before=1 and removed dropped), the changes viewer site/examples/shadcn-changes/, the shadcn pair that site:build builds with --base --live from .describe-me and the SHADCN_CHANGED=1 run (__base/ with the project id, changes.json as diff --out writes it, the meta, no machine path, the marks of tests, files and groups, the header's counts, the timeline's dom, css and new marks, and with a routed report the Changed filter with the search, a tag and changed=1, the removed names as text, the first change instead of Live and a report for another run, and Before and After on its stage: the switch, B and before=1 with Card's Button at 36px and 40px, the inspector, the same zoom on both sides, the toolbar's row at 1280 and 1366 px and the switch at 390 px, After for another frame, another test and Live, each run's preview head, a base snapshot and a base manifest that do not load, and a base manifest that loads on a later poll, and with a routed report an added frame's disabled Before, a gone frame with removed= in the timeline and the inspector, ← → and the Changed filter, #changed=1 on a first change that is a removed frame, and links that drop before=1 and removed), react-browser shows and filters by its tag forms and folds a long props table, react-browser's sidebar groups (the first row for a link without a test, order and nesting with the ungrouped file last, a closed group kept after a reload, ↑ ↓ in tree order and past it, a link and a click into closed groups, the search by a group's name, the one-file group shown as its file in either case and over a stale closed state, plain group rows under a search and a tag, a nested one-file group hidden by its closed parent, groups whose files lose every test, and the same manifest without groups), and no group in the other viewers, an overview with several components paints every gallery in every viewer, hover and focus in a replayed frame, a frame link and a thumbnail (selector forms, a preview-head stylesheet and its @import, an old frame without states, and the default ring under a layered reset), a link to a test opens it in Live in every viewer and Live shows its loading state (the dimmed recorded frame until the first status, one slot after leaving Live or picking another test while it loads, and reduced motion), the stage background (bg sets the canvas and the frames' color scheme, the canvas takes the page's background, dark also applies the dark variant and gives the Material UI frame its dark card and primary, and no frame it opens says it has only a light variant, in replay, in Live and in the overview), the sidebar's edge sets the width from the keyboard and by dragging, per project and kept after a reload, the panel toggles and [ ] hide and show the sidebar and the inspector, kept after a reload, and a narrow window starts with them hidden, and the viewer theme (it survives a reload, under auto picks the canvas and the frames' color scheme, and under light, dark and transparent changes nothing), and in react-browser live=0, frame, an old live=1 link, L, ↑ ↓, the timeline, a thumbnail and a preview that is starting or off give the recorded frame or Live as the link says, in Chromium, after pnpm site:build
pnpm docs:screenshots [page.html …]   # light and dark, 1280 and 390 px wide [--out dir]
pnpm docs:link react-browser "<full test name>" [frame]   # a deep link into an example viewer for a docs page
pnpm demo:record [submits|rejects|foundations|states …] [--out dir]   # the demo videos of the shadcn viewer for the README and social media, as WebM, MP4 and GIF into demo/, after pnpm site:build, needs ffmpeg
cd examples/stackblitz && npm install && npm test   # the StackBlitz starter: 6 tests, jsdom, on the published packages, outside the pnpm workspace
pnpm smoke            # pack + install tarballs in a fresh project [--vite x.y.z] [--vitest x.y.z] [--react x.y.z] (Node ^20.19 || >=22.12)
```

## Rules of the road

- One exported function or class per file. Barrel `index.ts` only re-exports.
- Do not change a package's public exports without saying so explicitly.
- The core and viewer packages must stay free of React imports. React lives
  only in `packages/react`.
- The browser path never imports Testing Library and the DOM path never
  imports `vitest/browser`: they live behind separate entry points
  (`setup` / `setup-dom`, `@describe-me/react` / `./testing-library`,
  `@describe-me/react/live` / `./live-testing-library`).
- The plugin's per-environment logic (render redirect, setup file, config)
  lives in `packages/vitest/src/browser-profile.ts` and `dom-profile.ts`.
  `plugin.ts` imports only the chosen one, so browser mode never loads the
  DOM code.
- Live mode (`DESCRIBE_ME_LIVE=1`, set only by `createLiveServer()` and
  `buildLive()` while they load the config) lives in
  `packages/vitest/src/*live*.ts`, and a test run never takes that path.
- The CLI reaches `@describe-me/vitest/live` only through the project's root,
  and `describe-me` never depends on `@describe-me/vitest`.
- `describe-me diff` reports and never gates: it exits 0 whatever changed. It
  matches tests by stable id, frames by snapshot name and then by DOM key, and
  a changed frame is `dom` or `css`. Its copy of the stable id formula in
  `packages/viewer/cli/test-index.ts` follows
  `packages/vitest/src/stable-test-id.ts`, so change both together.
  `changes.json` (`packages/viewer/cli/changes-report.ts`) only gains fields
  in version 1, and `changes.md` stays within GitHub's comment limit.
- `describe-me diff --shots` renders frames only in the CLI, through the
  viewer's `frame.html` on a Vite dev server and the project's own Playwright.
  `playwright` stays an optional peer, `frame.html` never goes into
  `describe-me build`, and nothing stays outside `--out`.
- `describe-me build --base` and `dev --base` give the viewer `__base/` and
  `__data/changes.json`, which the CLI computes with `diffRuns`. The viewer
  fetches the report only when `index.html` carries the `describe-me-changes`
  meta, and `__base/manifest.json` only when it has a report, so a viewer
  without `--base` makes no extra request.
- `.github/workflows/changes.yml` comments what changed on every pull
  request. Its `report` job records the four examples on the base and on the
  pull request with `contents: read` and no secret. Only its `comment` job
  sees `DESCRIBE_ME_COMMENT_TOKEN`, and it never checks out or runs the pull
  request's code. It edits or deletes only the account's comments that start
  with `<!-- describe-me:changes -->`.
- Snapshots are DOM + stylesheets via rrweb-snapshot; do not add layout or
  screenshot capture to the hot path without measuring (`bench:micro`).
- A change in behaviour updates its docs page in the same PR.
- Verify with build + tests + lint + format + `pnpm check-docs` before reporting done.
- Do not commit or push unless asked.
