# @describe-me/vitest

## 0.13.0

### Patch Changes

- [#146](https://github.com/grzehub/describe-me/pull/146) [`da3c294`](https://github.com/grzehub/describe-me/commit/da3c29475bd62bba0ce755c7a732d14fa105b5b4) Thanks [@grzehub](https://github.com/grzehub)! - In browser mode, a test added or removed in a file no longer changes the snapshots of the tests after it. `render()` of vitest-browser-react gives the page's body and its container a test id such as `data-testid="__vitest_3__"` when they have none, and numbers them through a test file. That number was part of the stored DOM, so every later render in the file got a new snapshot file when the order changed, and two tests of a file that rendered the same thing did not share one. The reporter now leaves such an id out, under whatever attribute `browser.locators.testIdAttribute` names. A test id of your own stays. Snapshot hashes of browser-mode frames change once. A filtered run keeps the snapshots an earlier version wrote for the tests it skips, so run the whole suite once after upgrading.
- Updated dependencies [[`c09fb83`](https://github.com/grzehub/describe-me/commit/c09fb833b221219d0dd06b388a31cb2544b82f05), [`c09fb83`](https://github.com/grzehub/describe-me/commit/c09fb833b221219d0dd06b388a31cb2544b82f05), [`c09fb83`](https://github.com/grzehub/describe-me/commit/c09fb833b221219d0dd06b388a31cb2544b82f05), [`c09fb83`](https://github.com/grzehub/describe-me/commit/c09fb833b221219d0dd06b388a31cb2544b82f05)]:
  - describe-me@0.13.0
  - @describe-me/core@0.13.0

## 0.12.2

### Patch Changes

- [#135](https://github.com/grzehub/describe-me/pull/135) [`9761923`](https://github.com/grzehub/describe-me/commit/9761923bae55f4f412fffd3066131108a3412423) Thanks [@grzehub](https://github.com/grzehub)! - Stored snapshots no longer name the server of the test page, so the same DOM gets the same snapshot file in every run. Before, a run on another port, which Vitest picks when its usual one is taken, stored every browser-mode frame under a new name, and a link such as `href="#top"` carried Vitest's session id and the absolute path of the test file into the snapshot and the static site. A URL on the test page's server that names no project file is now stored as `describe-me-page:` and what followed the origin, such as `describe-me-page:/pricing`, and a link into the page itself as `describe-me-page:#top`. It loads nothing in the viewer, as before. The links of Vitest's own page, its icon and the preload of its runner, are left out. `@describe-me/core` exports `PAGE_URL_PREFIX`, and `TestRecord` has an optional `page`. Snapshot hashes change once. A filtered run keeps the snapshots an earlier version wrote for the tests it skips, so run the whole suite once after upgrading.
- Updated dependencies [[`9761923`](https://github.com/grzehub/describe-me/commit/9761923bae55f4f412fffd3066131108a3412423)]:
  - @describe-me/core@0.12.2
  - describe-me@0.12.2

## 0.12.1

### Patch Changes

- [#132](https://github.com/grzehub/describe-me/pull/132) [`5e8913d`](https://github.com/grzehub/describe-me/commit/5e8913db94e8586e1cc01dfdada94c5b64f6e332) Thanks [@grzehub](https://github.com/grzehub)! - A run with TypeScript 7 installed no longer fails at its end. TypeScript 7, `latest` on npm since July, imports fine but has no compiler API that the props reader can use, and the reader threw: every test passed, yet Vitest reported an unhandled `TypeError` and exited with 1, and the reporter wrote no manifest. The reporter now warns once, `typescript 7.0.2 has no compiler API that describe-me can use, component props will not be documented`, and writes the manifest without props tables, as it does without TypeScript. Props tables still need TypeScript 5 or 6. Any other error while reading props warns with its message and leaves only the props out.
- Updated dependencies []:
  - @describe-me/core@0.12.1
  - describe-me@0.12.1

## 0.12.0

### Minor Changes

- [#123](https://github.com/grzehub/describe-me/pull/123) [`bb1b669`](https://github.com/grzehub/describe-me/commit/bb1b66968d84c4e35f2772a2a48af1f9f30247df) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Frames show hover and focus. Each frame records which elements were in `:hover`, `:focus`, `:focus-visible` and `:focus-within`, and the viewer replays them on the stage, in the overview, in frame links and in static builds. In browser mode the browser decides, and a hover shows only while `hover()` is the test's last pointer gesture. In jsdom and other DOM environments `hover()`, `unhover()`, the clicks and the enter, over, leave and out events of `fireEvent` move the hover, and `:focus-visible` follows a text field or the last keyboard gesture. `:active` is not recorded. Frames recorded before 0.12 replay as before.

  `@describe-me/core/types` exports `PSEUDO_STATES_ATTRIBUTE`, the attribute that holds the states in a stored snapshot, and the types `PseudoState`, `RecorderEnvironment` and `GestureKind`. `RecorderOptions` takes `environment`, which the setup files set. Adapters report gestures with `recorder.noteGesture(kind, target?)`. The recorder protocol is 3, so all describe-me packages must be on 0.12 together.

- [#127](https://github.com/grzehub/describe-me/pull/127) [`c647ac5`](https://github.com/grzehub/describe-me/commit/c647ac5b2ac24a007adbded9eed65c70d09ec95f) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - `describeMe()` takes `sidebar: { groups }`, which puts test files into groups for the viewer's sidebar. Each key is a group path with `/` between levels, such as `'Components/Forms'`, and each value a glob or a list of globs relative to the Vitest root, matched as `include` is. A file joins the first key that matches it, and a file that matches none stays below the groups. A `*` segment in a key takes the folder name that the glob's `*` segment matched, so `'Features/*': 'src/features/*/**'` gives a group per feature folder. A malformed option throws before any test runs, and a key that gets no test file adds a setup warning. `DescribeMeReporterOptions` takes the same `sidebar`.

  The manifest carries the groups. `ManifestModule.group` is the group path of a test file, and `Manifest.sidebar.groups` lists every group that holds a file, in sidebar order. Both are absent without the option.

### Patch Changes

- Updated dependencies [[`bb1b669`](https://github.com/grzehub/describe-me/commit/bb1b66968d84c4e35f2772a2a48af1f9f30247df), [`c647ac5`](https://github.com/grzehub/describe-me/commit/c647ac5b2ac24a007adbded9eed65c70d09ec95f), [`8d92ded`](https://github.com/grzehub/describe-me/commit/8d92ded48094c0813fb9afd2a9997e0d21e02863)]:
  - @describe-me/core@0.12.0
  - describe-me@0.12.0

## 0.11.0

### Minor Changes

- [#117](https://github.com/grzehub/describe-me/pull/117) [`06219e2`](https://github.com/grzehub/describe-me/commit/06219e27f53f01ed39d87cb390479e7b658bac0f) Thanks [@grzehub](https://github.com/grzehub)! - A plain theme module's type styles are one token each. An object with a `fontSize` and at least one more of `fontFamily`, `fontWeight`, `lineHeight`, `letterSpacing` and `textTransform`, such as `typography.title`, becomes a typography token with its parts, as Material UI's variants are, so Foundations shows it as one sample line in the whole style. A number is in px for a size and a letter spacing, as React writes it, in Material UI's variants too. A weight or a line height written as a string, such as `'600'` or `'1.5'`, now counts as one when its path names it, where it used to land in Other.

### Patch Changes

- Updated dependencies [[`4985c9d`](https://github.com/grzehub/describe-me/commit/4985c9d91ac66c3f731e688b4de47f6aabcb0911)]:
  - describe-me@0.11.0
  - @describe-me/core@0.11.0

## 0.10.0

### Minor Changes

- [#109](https://github.com/grzehub/describe-me/pull/109) [`71a008c`](https://github.com/grzehub/describe-me/commit/71a008ca85bd06eecaf576674fbaccd18ff601ca) Thanks [@grzehub](https://github.com/grzehub)! - `describe-me dev` serves the live preview through its own port, under `/__describe-me/`, so the viewer and Live share one address, and one forwarded port, in a container or a web IDE such as Codespaces or StackBlitz, reaches both. The live server still runs on a free port on localhost, now with `/__describe-me/` as its Vite `base`, so its modules and HMR socket sit under that path, and the CLI proxies every request and websocket under the path to it. `__live.json` says `ready` with the base `__describe-me/`, relative to the viewer, the way a static site says `__live/`. `createLiveServer()` in `@describe-me/vitest/live` returns `origin`, the server's `http://localhost:<port>`, next to `base`; a live server of an earlier version has none, and the viewer then opens its absolute base as before.

- [#111](https://github.com/grzehub/describe-me/pull/111) [`73474c5`](https://github.com/grzehub/describe-me/commit/73474c59dc261149d908e324b0641bf3070c0542) Thanks [@grzehub](https://github.com/grzehub)! - The viewer's header shows the project's name after the sygnet, and the tab's title reads `<project> · describe-me`, so two viewers tell apart. The reporter writes the name to the manifest's new `project` field: the `name` of the nearest package.json at or above the Vitest root, else the root directory's name. A manifest without it, from an earlier version, keeps the `describe(me)` wordmark.

### Patch Changes

- Updated dependencies [[`f1916c6`](https://github.com/grzehub/describe-me/commit/f1916c68548c280ee5edaf8464c148bb28fe0e64), [`23ae356`](https://github.com/grzehub/describe-me/commit/23ae356b2e9b20792278482a7370e6ee82e9b700), [`71a008c`](https://github.com/grzehub/describe-me/commit/71a008ca85bd06eecaf576674fbaccd18ff601ca), [`73474c5`](https://github.com/grzehub/describe-me/commit/73474c59dc261149d908e324b0641bf3070c0542), [`a9fffdc`](https://github.com/grzehub/describe-me/commit/a9fffdc68e233657b49311f7ee034c8b22cfcf96)]:
  - describe-me@0.10.0
  - @describe-me/core@0.10.0

## 0.9.0

### Minor Changes

- [#94](https://github.com/grzehub/describe-me/pull/94) [`e0c80ad`](https://github.com/grzehub/describe-me/commit/e0c80ada45a7fd6607157655f40371a80a57b494) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - The reporter writes the design-system foundations of the project to `foundations.json` next to `manifest.json`. It lists the design systems that `package.json` and `components.json` name (Tailwind, shadcn/ui, Material UI, Chakra UI, Mantine, Radix Themes, styled-components, Emotion, Ant Design), the recorded stylesheets that declare custom properties on `:root`, `:host`, `html`, `.dark`, `.light` or `[data-*]`, and the stylesheets with `@font-face`. It also holds the Tailwind 4 theme, each token marked `project` or `default`. The option `foundations: { theme: 'src/theme.ts' }` (or `'src/theme.ts#name'`) adds the tokens of a Material UI theme or a plain theme object, with `light-dark()` values split into light and dark. `foundations: false` switches it off, and `DescribeMeReporterOptions` takes the same option. The manifest has an optional `foundations` field with the systems, the token count and the problems. `manifestDiagnostics()` returns the problems as `foundationsErrors`, which the terminal and the viewer's diagnostics menu show. `foundationsErrors` is a new required member of `ManifestDiagnostics`, so code that builds a `ManifestDiagnostics` object itself has to add it. `@describe-me/core/types` exports `Foundations`, `FoundationsSheet`, `FoundationsSystem`, `FoundationToken`, `FoundationGroup`, `FoundationTokenType`, `DesignSystemId` and `ManifestFoundations`. When `describe-me build` vendors fonts, it points the copied `foundations.json` at the moved style chunks.

- [#97](https://github.com/grzehub/describe-me/pull/97) [`1c676fc`](https://github.com/grzehub/describe-me/commit/1c676fcce1ea58eb0f75291a1e92b14e08caf498) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Foundations marks the Material UI defaults of a theme module. The reporter imports `createTheme` from the project's own `@mui/material/styles`, builds a theme with the same light and dark schemes and `cssVariables` and nothing else, and marks each token with the same value as `default`. A typography variant counts only when every part matches. When only the light or only the dark value is a default, the token gets `modeOrigins`, a new optional field of `FoundationToken`, and the view shows the `default` badge for the mode on screen. When `@mui/material/styles` does not import or has no `createTheme`, the tokens stay `project` and `foundationsErrors` says so in one sentence. A project that uses Material UI without `foundations.theme` and without `cssVariables` keeps `foundations.json` and the manifest's `foundations` summary at 0 tokens. Its Foundations entry shows, and the page holds only the setup hint, which also says that only a theme module marks the defaults.

- [#98](https://github.com/grzehub/describe-me/pull/98) [`f26afe9`](https://github.com/grzehub/describe-me/commit/f26afe96ae463b44cb9195d3eb4f8d9b106290b3) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - `bg=dark` on the stage shows the project's dark variant. Replayed frames, the overview's thumbnails and the test in Live get the `.dark` class or the `[data-*="dark"]` attribute that Foundations detects on their root, so a shadcn/ui component shows its dark colors. `light`, `auto` and `transparent` leave the root as the test recorded it, and a frame recorded in its dark variant stays dark. The variant comes from `foundations.json`, so without tokens `bg=dark` sets only the color scheme, as before. In Live the viewer posts the variant to the live page. The page applies it without a reload once the test has rendered, and takes back only what it applied. `@describe-me/core/types` exports `VIEWER_MESSAGE_SOURCE`, `DarkVariantRoot`, `ViewerRequest` and `ViewerMessage`, and `@describe-me/core/live` exports `listenToViewer()`. The live page accepts the message only from the window that frames it, from the origin its URL names. A live page of an earlier version ignores it, so `LIVE_PROTOCOL` stays 1.

### Patch Changes

- [#93](https://github.com/grzehub/describe-me/pull/93) [`541cc2d`](https://github.com/grzehub/describe-me/commit/541cc2d6d78d60e29c209de743aa19d244489b18) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - `buildLive()`, and so `describe-me build --live`, runs the project's Vite plugins as the dev server does. A plugin whose `apply` is `'serve'` runs, one whose `apply` is `'build'` does not, and an `apply` function gets `command: 'serve'`. A plugin split in two by `apply`, such as `@tailwindcss/vite`, used to run neither half in the static live preview, so Tailwind classes had no CSS there. It generates the same CSS as under `describe-me dev` and in the tests. A plugin kept by its `apply` runs without `transformIndexHtml`, which Vite calls without a server in a build, so `@vitejs/plugin-react-swc` still builds. A plugin that needs the dev server itself has none there. See `limit-live-dev-server` on the limitations page.

- [#90](https://github.com/grzehub/describe-me/pull/90) [`753a3ee`](https://github.com/grzehub/describe-me/commit/753a3ee1869d334c9656086599be6df425e4c7c8) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Recorded data and the static site no longer name the machine that ran the tests. Snapshots drop every `<script>`, which the viewer never runs. Vite's `data-vite-dev-id` becomes a path relative to the project root, or a `node_modules/…` path for a package outside it, or is left out. Test errors, `setupWarnings` and `assetsMissing` name files relative to the root, so an `assetsMissing` entry outside the root reads `../…` or `node_modules/…` instead of `/@fs/<absolute path>`. `describe-me build` writes a project id as `root` in the site's copy of the manifest, and the live build names source files relative to the root. `.describe-me/manifest.json` keeps the absolute `root`. Snapshot hashes change once. A filtered run keeps the snapshots an earlier version wrote for the tests it skips, so run the whole suite once after upgrading.
- Updated dependencies [[`e0c80ad`](https://github.com/grzehub/describe-me/commit/e0c80ada45a7fd6607157655f40371a80a57b494), [`162099b`](https://github.com/grzehub/describe-me/commit/162099b36eca315295bbaf080fd0a4e9e271c959), [`2184616`](https://github.com/grzehub/describe-me/commit/2184616bca9bb528093de3304860f6d300ca2b23), [`2b4423f`](https://github.com/grzehub/describe-me/commit/2b4423f27c3567f3f3c0f568295549919d6db8bf), [`1c676fc`](https://github.com/grzehub/describe-me/commit/1c676fcce1ea58eb0f75291a1e92b14e08caf498), [`753a3ee`](https://github.com/grzehub/describe-me/commit/753a3ee1869d334c9656086599be6df425e4c7c8), [`f26afe9`](https://github.com/grzehub/describe-me/commit/f26afe96ae463b44cb9195d3eb4f8d9b106290b3), [`cead9e2`](https://github.com/grzehub/describe-me/commit/cead9e2872c09e6e43f91a880cc5e10168ba7afa)]:
  - @describe-me/core@0.9.0
  - describe-me@0.9.0

## 0.8.0

### Minor Changes

- [#82](https://github.com/grzehub/describe-me/pull/82) [`5c922ee`](https://github.com/grzehub/describe-me/commit/5c922ee5b09a50b36ca85a4c2dace19cc4e29567) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Frames stand on the stage without a card. The slot and its iframe have no background, rounded corners, ring or shadow, so a frame shows only what the page's own CSS paints. A live frame loses its accent ring too, and only the Live toggle in the toolbar shows that Live is on.

  A background switch next to the viewport presets picks the canvas: `auto` (default), `light`, `dark` or `transparent` (a checkerboard). It also sets the frame's `color-scheme`, so `prefers-color-scheme` inside the frame follows the switch, not the system. `auto` is light unless the recorded page declares a dark scheme on its root or paints its `html` or `body` dark. The overview's thumbnails follow the switch. The link keeps it as `bg=light|dark|transparent`.

  - Behaviour change: on a system in dark mode, frames used to show the component's `prefers-color-scheme: dark` rules on a white card. `auto` now shows them light, unless the page declares a dark scheme. Pick `dark` to see them.
  - Every replayed frame and the live page start their `<head>` with `:where(:root) { color-scheme: light dark }`, so the frame follows the switch. A page that sets its own `color-scheme` keeps it.

### Patch Changes

- Updated dependencies [[`b9a39f3`](https://github.com/grzehub/describe-me/commit/b9a39f30d68f14aec5a1228a5e37b29a445d5404), [`bcf267d`](https://github.com/grzehub/describe-me/commit/bcf267dc678cd5f12edb347cafb477bc44ecd85f), [`d8dec54`](https://github.com/grzehub/describe-me/commit/d8dec54a1af9c70631248145a626767d5e75ab55), [`a80497a`](https://github.com/grzehub/describe-me/commit/a80497ab75fd9a5e47aa7456282eb093d349a386), [`5c922ee`](https://github.com/grzehub/describe-me/commit/5c922ee5b09a50b36ca85a4c2dace19cc4e29567), [`2f5371f`](https://github.com/grzehub/describe-me/commit/2f5371fc1c1445b83c290c880cbb91525259f5f3)]:
  - describe-me@0.8.0
  - @describe-me/core@0.8.0

## 0.7.0

### Minor Changes

- [#76](https://github.com/grzehub/describe-me/pull/76) [`eb691d4`](https://github.com/grzehub/describe-me/commit/eb691d4a8f27eb1e061f7fec765379c579cf48d4) Thanks [@sebastianmusial](https://github.com/sebastianmusial)! - Pick single tests for the docs with Vitest tags. `describeMe({ stories })` takes `'all'` (default, every test of the recorded files) or `'tagged'` (only tests tagged `docs`, on the test, a `describe` or the file through `@module-tag docs`). A test tagged `no-docs` is never a story. The plugin defines both tags in `test.tags`. Tags need Vitest 4.1: on 4.0 `stories: 'tagged'` throws, and `no-docs` has no effect.

  - `DescribeMeOptions` and `DescribeMeReporterOptions` add `stories`.
  - `ManifestTest` adds `tags`, so a filtered run drops tests the current `stories` no longer selects.

### Patch Changes

- Updated dependencies [[`eb691d4`](https://github.com/grzehub/describe-me/commit/eb691d4a8f27eb1e061f7fec765379c579cf48d4), [`7b64ddd`](https://github.com/grzehub/describe-me/commit/7b64ddde00c6924cfab2f2e1a903517e8ea8250f)]:
  - @describe-me/core@0.7.0
  - describe-me@0.7.0

## 0.6.1

### Patch Changes

- [#77](https://github.com/grzehub/describe-me/pull/77) [`0bbadf6`](https://github.com/grzehub/describe-me/commit/0bbadf6d11fcf82363359584a907db4da488521c) Thanks [@sebastianmusial](https://github.com/sebastianmusial)! - Record tests in inline `test.projects`. In Vitest 5 those share the root's Vite server and skip the plugin's `config` hook, so they got the render redirect and `RTL_SKIP_AUTO_CLEANUP` but not the setup file: their tests recorded nothing and left every component mounted for the next test. The plugin now adds its setup file to every project it serves in `configureVitest`. Until you upgrade, `test.sharedViteServer: false` in the root config avoids it.

  A project without describe-me, with `extends: false` or a config file of its own, keeps Testing Library's auto-cleanup. The plugin sets `RTL_SKIP_AUTO_CLEANUP` in each project it serves, no longer in the root's `test.env`, which Vitest hands to every project. Until you upgrade, `test.env: { RTL_SKIP_AUTO_CLEANUP: '' }` in such a project avoids it.

- Updated dependencies []:
  - @describe-me/core@0.6.1
  - describe-me@0.6.1

## 0.6.0

### Minor Changes

- [#70](https://github.com/grzehub/describe-me/pull/70) [`fdb8a2b`](https://github.com/grzehub/describe-me/commit/fdb8a2bb79651478b98b602a71564fd9001109e4) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Live preview runtime. `createLiveServer({ root, configFile?, port? })` from the new `@describe-me/vitest/live` starts a second Vite dev server on the project's own Vitest config. Its page imports one test file in the browser, with `vitest`, the render modules, `vitest/browser` and `@describe-me/vitest` swapped for shims. It runs the test's `beforeAll` and `beforeEach` hooks and its body, and stops at the first render. The component stays mounted and live, and nothing after the render runs.

  - New entry points, used by the live preview and not for import in tests: `@describe-me/core/live`, `@describe-me/vitest/live-runtime`, `@describe-me/react/live` and `@describe-me/react/live-testing-library`.
  - `@describe-me/core/types` adds `LiveStatus`, `LiveReport`, `LiveMessage`, `LIVE_MESSAGE_SOURCE` and `LIVE_PROTOCOL`.
  - `describeMe()` exposes `api.live.protocol`. While `createLiveServer()` loads the config, it adds no setup file, reporter or recording redirect and serves the live page instead. Test runs do not change.
  - The manifest has a new field, `configFile`: the config file of the run, relative to `root`.
  - `@describe-me/react` peers on `react-dom` `^18.0.0 || ^19.0.0`.

- [#73](https://github.com/grzehub/describe-me/pull/73) [`39ede6d`](https://github.com/grzehub/describe-me/commit/39ede6dcf0569c7245acc231cfa27330aa968e38) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Live preview of setup files and fixtures. The live page imports the project's `test.setupFiles` before the test file, under the same shims, and their hooks run as in Vitest. It computes the `test.extend` fixtures a test uses, without their teardown. It runs `aroundEach` and `aroundAll` around the rest of the arrange phase, and names `each` and `for` rows the way the installed Vitest does.

  - `describeMe({ live })`: `live: { setupFiles }` replaces `test.setupFiles` for the live preview, for a setup file that needs Node such as MSW's `setupServer`. `live: false` switches the preview off for the project. Test runs ignore the option.
  - `LiveStatus` adds `setup-failed`: a setup file did not load in the browser. The detail names the file.
  - `vi.mock` and `vi.doMock` still do nothing live. The page posts a `notice` that names the module, and the inspector lists it.
  - A package that imports `vitest`, such as `@testing-library/jest-dom/vitest`, gets the shim too.
  - The plugin exposes `api.live.enabled`. With `live: false`, `createLiveServer()` rejects with the code `DESCRIBE_ME_LIVE_OFF`, and `describe-me dev` reports the preview as off and hides the Live toggle.
  - `LivePageOptions` of `@describe-me/vitest/live-runtime` takes `setupFiles` and `vitestMajor`.
  - The recording hooks destructure the test context, so a test from `test.extend` no longer fails in Vitest with "The 1st argument inside a fixture must use object destructuring pattern".

- [#74](https://github.com/grzehub/describe-me/pull/74) [`dcafdb6`](https://github.com/grzehub/describe-me/commit/dcafdb63b6e720e016a29ee532bac7d5e584c9dc) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Live on the static site. `describe-me build --live` builds the live preview into the site as `__live/` and writes `__live.json`, so the viewer of a static site shows the Live toggle and mounts a test the way `describe-me dev` does. Without `--live` the site has no Live, as before. With it, the site holds the compiled code of the components, the test files and the setup files, with their test data.

  - `buildLive({ root, configFile?, outDir, testFiles })` in `@describe-me/vitest/live` builds the live page with the project's own Vite and config, in mode `test`, as a development build. It bundles `live.html`, the setup files and a lazy import of each test file, with a relative base, unminified so that names taken from functions stay as Vitest sees them. It resolves to `{ protocol }`, and rejects with the code `DESCRIBE_ME_LIVE_OFF` when the config sets `live: false`.
  - An import that does not load in the browser, such as `node:fs`, does not stop the build. The build warns, and the page reports `import-failed` for a test file that imports it, or `setup-failed` for a setup file.
  - `describe-me build` takes `--live` and `--root`. A live build that fails stops the command with exit code 1 and leaves no `__live/`.
  - The viewer reads a relative `base` from `__live.json` and frames the live page on its own origin.

### Patch Changes

- Updated dependencies [[`24bd710`](https://github.com/grzehub/describe-me/commit/24bd710bae3f606314afb3f0128be0944b5da3fd), [`fdb8a2b`](https://github.com/grzehub/describe-me/commit/fdb8a2bb79651478b98b602a71564fd9001109e4), [`39ede6d`](https://github.com/grzehub/describe-me/commit/39ede6dcf0569c7245acc231cfa27330aa968e38), [`dcafdb6`](https://github.com/grzehub/describe-me/commit/dcafdb63b6e720e016a29ee532bac7d5e584c9dc)]:
  - describe-me@0.6.0
  - @describe-me/core@0.6.0

## 0.5.4

### Patch Changes

- [#66](https://github.com/grzehub/describe-me/pull/66) [`1b27eca`](https://github.com/grzehub/describe-me/commit/1b27ecac9d21d5a3940bd7027139282f56665e4b) Thanks [@grzehub](https://github.com/grzehub)! - The package pages on npm point at the docs site. Every README opens with a link to the docs and the two live example viewers, explains which package you need, and shares one quick start. The details moved to the docs pages they link. The package descriptions and keywords are aligned, and `visual testing` is gone from the keywords because describe-me does no visual regression testing.
- Updated dependencies [[`1b27eca`](https://github.com/grzehub/describe-me/commit/1b27ecac9d21d5a3940bd7027139282f56665e4b)]:
  - describe-me@0.5.4
  - @describe-me/core@0.5.4

## 0.5.3

### Patch Changes

- [#64](https://github.com/grzehub/describe-me/pull/64) [`98e748e`](https://github.com/grzehub/describe-me/commit/98e748ecd8ab27d4ea866b6bcfb88ec76c20fbbe) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - In jsdom, recording no longer hides React act warnings.

  - **User-event frames take no wait under Testing Library** (`@describe-me/vitest`). With `@testing-library/react` loaded, the frame of a `@testing-library/user-event` call is taken as soon as the call resolves. Testing Library already runs each event in `act()` and drains a macrotask before the call returns, so the DOM is committed. In 0.5.2 the recorder waited one more macrotask with React's act flag off. An update that landed in that wait did not warn, while a run without describe-me warned. The frame shows the page as the test's next line sees it, so an update that lands one macrotask after the call is no longer in it. Without `@testing-library/react`, and in browser mode, user-event frames still wait one macrotask.
  - **The Testing Library entry tells the setup file** (`@describe-me/react`). Importing `@describe-me/react/testing-library` leaves a check on `globalThis`. The check holds while `@testing-library/dom` keeps the `asyncWrapper` that `@testing-library/react` configured. Mixed package versions fall back to the wait.

  The recorder still waits one macrotask, with the act flag off, after a `step()`, before the closing frame, and before a `lazy` or `{ pending }` render frame that is still held back when the test ends. Warnings can still differ there. No exports change.

- Updated dependencies []:
  - @describe-me/core@0.5.3
  - describe-me@0.5.3

## 0.5.2

### Patch Changes

- [#53](https://github.com/grzehub/describe-me/pull/53) [`de9aad9`](https://github.com/grzehub/describe-me/commit/de9aad9c5070af81a22e9e3119c6b2712093bb40) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Recording no longer adds React act warnings in jsdom.

  - **The recorder waits with React's act flag off** (`@describe-me/vitest`). After each interaction or step, and before a deferred render frame or the closing frame, the recorder waits one macrotask for the page to settle. `setup-dom` turns `IS_REACT_ACT_ENVIRONMENT` off for that wait and restores it afterwards, as Testing Library's async utilities do. An update that landed in the wait used to log an act warning that a run without describe-me never showed. Browser mode is unchanged.
  - **`RecorderOptions.aroundWait`** (`@describe-me/core`). An optional function that runs each wait of the recorder, passed to `recorder.configure()`. A later `configure()` without it keeps the current one. Its type is exported as `AroundWait`.
  - **Recorder protocol 2.** A copy of `@describe-me/core` from 0.5.1 or earlier next to these packages fails with "all describe-me packages must be on the same version" instead of silently losing the fix.

- [#50](https://github.com/grzehub/describe-me/pull/50) [`effa0e6`](https://github.com/grzehub/describe-me/commit/effa0e6c90fe85f490a71321189257de1ae4fc74) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - An empty `include` records nothing.

  - **`include: []` selects no test file** (`describeMe()` and `DescribeMeReporter`). It used to select every file, like a missing `include`. The reporter warns once when Vitest starts. Leaving `include` out still records every test file.
  - **`exclude: '**'` keeps the plugin on and records nothing**, without a warning. The README describes both.
  - The `'describe-me'` key on Vitest's `ProvidedContext` types `include` as `CompiledGlob[] | null`, where `null` means every test file.

  No exports change.

- [#52](https://github.com/grzehub/describe-me/pull/52) [`efcd9e9`](https://github.com/grzehub/describe-me/commit/efcd9e9f052ecaee2bf4298b415b3053399c1fcd) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - The plugin keeps Vitest's default reporters. When the config named no reporters, the plugin set `['default', <its reporter>]`, which replaced the list Vitest picks on its own. AI agent sessions lost `minimal` (`agent` on Vitest 4.1), which hides what passing tests print, and GitHub Actions lost the `github-actions` annotations. The plugin adds its reporter to that list instead. Reporters named in the config still win, and the plugin adds only its own next to them.

  `@describe-me/vitest` depends on `std-env`, which Vitest itself uses to detect agents. No exports change.

- [#54](https://github.com/grzehub/describe-me/pull/54) [`460d699`](https://github.com/grzehub/describe-me/commit/460d6995fd1d44d9b75e45b53857867bf83ad8d8) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - A run that records no component no longer loads TypeScript. The reporter reads props with TypeScript only when a recorded test rendered a component, so runs with `exclude: '**'` or `include: []` skip it. In the jsdom example this takes 324 ms off a run with `exclude: '**'`. A JavaScript-only project sees the "typescript is not installed" warning only when there are props to document. No exports change.
- Updated dependencies [[`de9aad9`](https://github.com/grzehub/describe-me/commit/de9aad9c5070af81a22e9e3119c6b2712093bb40)]:
  - @describe-me/core@0.5.2
  - describe-me@0.5.2

## 0.5.1

### Patch Changes

- [#49](https://github.com/grzehub/describe-me/pull/49) [`2130974`](https://github.com/grzehub/describe-me/commit/2130974e4a926bd8470c90fb8d0e413c009b57b0) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Docs.

  - **One version for every describe-me package.** Each package README says to install and upgrade them together.
  - **`describe-me build` and the network.** The viewer README names the font hosts `build` contacts, what an unreachable host costs, and how `--no-vendor-fonts` keeps the build offline.

  No code or API changes.

- [#47](https://github.com/grzehub/describe-me/pull/47) [`43d8a2e`](https://github.com/grzehub/describe-me/commit/43d8a2e43178be0639b905fd91591ef6b3d30c76) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - One mistake no longer breaks a whole test run.

  - **A `renderFrame.pending` selector the test environment cannot parse falls back to `'lazy'`** (`@describe-me/core`). Every test file used to fail at setup. The recorder warns once per test file and takes render frames as with `renderFrame: 'lazy'`.
  - **Garbage collection leaves folders alone** (`@describe-me/vitest`). A folder inside `.describe-me/snapshots`, `styles` or `assets` stopped the reporter before it wrote `manifest.json`. Stray files are still deleted.

  No exports change.

- [#45](https://github.com/grzehub/describe-me/pull/45) [`63a2761`](https://github.com/grzehub/describe-me/commit/63a27619480ec413e88c95c3cc54e2ba987ea221) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - In jsdom, styled-components 6.0 to 6.3 no longer fail to load under Vite 6 and 7. These versions import tslib, and the optimizer bundled tslib's UMD file without its default export, so every test that imported styled-components failed with `Cannot destructure property '__extends' of 'import_tslib.default'`. The plugin points `tslib` at the `tslib.es6.mjs` that styled-components resolves. A `tslib` alias in your own `vitest.config.ts` is no longer needed.

  When that tslib is older than 2.5.3 and has no `tslib.es6.mjs` (styled-components 6.1.3 to 6.1.9 pin 2.5.0), the plugin leaves tslib alone and warns after the run: upgrade styled-components to 6.1.10 or later, or override tslib to 2.5.3 or later. The viewer lists the same warning behind its issues chip.

  Public API:

  - `@describe-me/core/types`: `Manifest.setupWarnings` and `ManifestDiagnostics.setupWarnings`. The second is a required member, which `manifestDiagnostics()` fills. Code that builds a `ManifestDiagnostics` object itself has to add it.
  - `@describe-me/vitest/reporter`: the `setupWarnings` option of `DescribeMeReporterOptions`.

  No existing export is renamed or removed.

- [#42](https://github.com/grzehub/describe-me/pull/42) [`75e9837`](https://github.com/grzehub/describe-me/commit/75e983729c68dd157619f1c7ab7601b70612bdd9) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - A guard against mixed describe-me versions in one project.

  - **A clear error instead of `is not a function`** (`@describe-me/core`). The shared test recorder carries a protocol number, `recorder.protocol`. When a copy of `@describe-me/core` finds a recorder that a copy with another protocol created, importing it throws "describe-me: all describe-me packages must be on the same version…". A recorder created by 0.5.0 is accepted. One created by 0.4 is not, so `@describe-me/react` 0.5.1 with `@describe-me/vitest` 0.4 fails every test file with that message.
  - **The manifest names its writer** (`@describe-me/core`, `@describe-me/vitest`). `manifest.json` gets `generator: { name, version }`, the reporter package and its version. The type is `Manifest.generator?: ManifestGenerator`, absent in manifests written before 0.5.1.
  - **The viewer warns about data from another version** (`describe-me`). A banner under the header names both versions when their major.minor differs. Data without `generator` shows no banner, because this viewer reads everything written before 0.5.1.
  - **Peer dependencies between the packages** (`@describe-me/react`, `@describe-me/vitest`). `@describe-me/react` peers on `@describe-me/vitest`, and `@describe-me/vitest` has an optional peer on `describe-me`. Both ranges start at this release (`^0.5.1`), so the package manager reports a mix at install time.

  Added: the `ManifestGenerator` type (`@describe-me/core`, `@describe-me/core/types`) and the read-only `recorder.protocol`. Nothing removed or renamed.

- Updated dependencies [[`2130974`](https://github.com/grzehub/describe-me/commit/2130974e4a926bd8470c90fb8d0e413c009b57b0), [`43d8a2e`](https://github.com/grzehub/describe-me/commit/43d8a2e43178be0639b905fd91591ef6b3d30c76), [`63a2761`](https://github.com/grzehub/describe-me/commit/63a27619480ec413e88c95c3cc54e2ba987ea221), [`6e36104`](https://github.com/grzehub/describe-me/commit/6e36104f73f59946845193e64e9cea97fea78f58), [`75e9837`](https://github.com/grzehub/describe-me/commit/75e983729c68dd157619f1c7ab7601b70612bdd9), [`e2803f0`](https://github.com/grzehub/describe-me/commit/e2803f05ef30cf6565c84e10e2dee5a6e3770fa6)]:
  - @describe-me/core@0.5.1
  - describe-me@0.5.1

## 0.5.0

### Minor Changes

- [#21](https://github.com/grzehub/describe-me/pull/21) [`993012b`](https://github.com/grzehub/describe-me/commit/993012babf8dc61727198729111619f8a5a5562f) Thanks [@grzehub](https://github.com/grzehub)! - Deterministic snapshots: identical DOM is now stored once.

  - rrweb node ids restart at 1 for every capture and `rootId` is gone, so two captures of the same DOM serialize to the same text and share one file in `snapshots/`. Snapshot file names change: the first full run after upgrading rewrites them and garbage-collects the old ones.
  - **Type change (`@describe-me/core`):** `Frame.snapshot` is now `string` (the rrweb serialized document as JSON text) instead of `unknown`, so code reading `task.meta.describeMe` directly gets a string per frame. The reporter still accepts object snapshots from an older core; upgrade all `@describe-me/*` packages together.
  - Frames are compared by their exact serialized text. A change to an element's HTML `id` attribute now counts as a change (it used to be ignored).
  - `recorder.capture(..., { settle: false })` takes the snapshot and records the frame before it returns.

  No exports added or removed.

- [#33](https://github.com/grzehub/describe-me/pull/33) [`fae43ef`](https://github.com/grzehub/describe-me/commit/fae43ef9e1780091839ff4d968435b3d436bebfe) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - The reporter lists the font families that frames use but nothing loads, and the hosts that frames load stylesheets from.

  - **New manifest fields** `Manifest.fontsMissing` (`FontMissing[]` with `family`, `tests` and `testId`, the first test that misses it) and `Manifest.remoteStylesheets` (`RemoteStylesheet[]` with `host` and `frames`). Both types are exported from `@describe-me/core` and `@describe-me/core/types`. Manifests written before this version do not have them, which counts as empty.
  - **`ManifestDiagnostics` has two new required members**, `fontsMissing` and `remoteStylesheets`, which `manifestDiagnostics()` fills. Code that builds a `ManifestDiagnostics` object itself has to add them.
  - A family counts as missing when it is the first family of a `font-family` or `font` declaration, with `var()` followed, and it is neither a generic or system family nor loaded by an `@font-face` rule, Google Fonts, Bunny Fonts or Fontsource on jsDelivr, in the frame or in the preview head. A stylesheet from any other host turns the check off for that frame, or for every frame when the preview head links it. So Adobe Fonts and custom CDNs never cause false alarms.
  - The reporter prints one warning line for each list. The viewer's issues chip shows both, and each missing family links to its first test.

  No existing export is renamed or removed.

- [#29](https://github.com/grzehub/describe-me/pull/29) [`26d38dc`](https://github.com/grzehub/describe-me/commit/26d38dc3561436e5bf4b4c27b48de2be81eb1bae) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Fonts and other page-level resources can be added to every replayed frame with the new `previewHead` option, and CSS files copied into `assets/` keep their fonts and images.

  - **New option `previewHead`** (`string`) on the plugin (`@describe-me/vitest/plugin`) and the reporter (`@describe-me/vitest/reporter`). It is HTML the viewer adds to the start of the `<head>` of every frame and thumbnail, like Storybook's `preview-head.html`. It never reaches the test page. Local files it links with `href` or `src` are copied into `assets/`, and so are the `url()` targets in its `<style>` blocks and `style` attributes. Remote URLs load from the network in the viewer. The reporter warns when it contains a `<script>`, because the viewer never runs scripts.
  - **New manifest field `Manifest.head`** (`@describe-me/core`): the preview head with local files as `describe-me-asset:` URLs. It is absent when `previewHead` is not set.
  - **New export `cssReferences()`** and its type `CssReference`, from `@describe-me/core` and the new entry point `@describe-me/core/css-references`. It lists the `url()` and `@import` references in CSS text with their positions. An unquoted URL runs until the closing parenthesis, so Google Fonts `css2` URLs, which contain semicolons, are read whole.
  - **Copied CSS files keep working.** When a project `.css` file is copied into `assets/`, its `url()` and `@import` targets are copied too and referenced by their stored names. A font declared in a linked `fonts.css` used to fail with a 404 in the viewer. Only fonts, images, cursors and CSS files are pulled in this way. Targets that cannot be found are listed in `assetsMissing`. CSS assets written by earlier versions stay as they are until their tests run again.
  - Garbage collection also keeps the assets the preview head refers to, and every file a kept CSS asset refers to.
  - The viewer waits up to 3 seconds for web fonts, then fits the stage and the thumbnails again, so the frame height matches the loaded font.

  No existing export changes.

- [#30](https://github.com/grzehub/describe-me/pull/30) [`c0cadfd`](https://github.com/grzehub/describe-me/commit/c0cadfd0f0c3072b4fa6bfc534e34b65d5e159d7) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Render frame timing: an opt-in `renderFrame` option takes the render frame once async content has loaded, and frames keep the order the test asked for them.

  - **New plugin option `renderFrame`** (`@describe-me/vitest/plugin`): `'eager'` (default, unchanged), `'lazy'` or `{ pending: string, timeout?: number }`. `'lazy'` takes the render frame right before the test's next interaction (a user event, `step()`, `fireEvent`, `render`, `rerender`, `unmount` or `cleanup`), or at the end of the test. `{ pending }` takes it as soon as nothing matches the CSS selector and the page shows content, and falls back to `'lazy'` after `timeout` ms (default 2000). Every render frame follows it, `rerender` included. The plugin rejects any other value before tests run, and an invalid selector fails when the setup file loads.
  - **Frames keep call order.** A frame sits where its capture was called, not where it finished. A capture still running when its test ends is dropped, so an interaction or `step()` the test did not await no longer lands in the next test or hides its first action. `at` is still the time the snapshot was taken.
  - **New recorder methods** (`@describe-me/core`, also through `@describe-me/vitest`). `recorder.configure({ renderFrame })` is called by the setup files with the plugin's option. Without the plugin, call it in your own setup file, listed after describe-me's. `recorder.beforeInteraction()` takes a deferred render frame now, for adapters. `recorder.flush()` waits for captures in flight, takes a deferred render frame and resolves to whether it took one. `recorder.generation` identifies the current test.
  - **New types** (`@describe-me/core`): `RenderFrameMode` and `RecorderOptions`, and the field `CaptureOptions.generation`. Pass `recorder.generation` as read when an interaction began, and a capture from an earlier test is dropped.
  - The `'describe-me'` key on Vitest's `ProvidedContext` gains `renderFrame`.
  - `@describe-me/react`: `render`, `rerender`, `unmount`, `fireEvent` and `cleanup` take a deferred render frame before they change the page. Signatures are unchanged.

  No exports removed. With the default `'eager'`, a test that awaits its interactions records the same frames as before.

- [#24](https://github.com/grzehub/describe-me/pull/24) [`48cbc2a`](https://github.com/grzehub/describe-me/commit/48cbc2ab5071494328a252659a1514c914fa5ad5) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Tests that render nothing are left out, and new `include` / `exclude` options choose which test files are recorded.

  - **Empty tests are skipped.** A test that records no frame before the closing one (no recording `render`, no interaction, no `step()`) now costs nothing: `recorder.capture('end', …)` returns before settling or taking a snapshot, and the reporter leaves the test out of the manifest. This includes failed tests without frames. Vitest still reports the failure. A test that renders outside the recording `render` (for example with `createRoot` by hand) is now left out too. Call `step()` to keep it. The viewer also hides such tests, and modules left empty, in data written by older versions.
  - **Filtered runs keep documentation.** A test skipped in a run (`.only`, `-t`, `.skip`) keeps the entry the previous run recorded for it, when its id and full name match.
  - **New plugin options `include` and `exclude`** (`string | string[]`): globs relative to the Vitest root, matched with picomatch, dotfiles included. `exclude` wins. Tests in other files still run but are not recorded, and their modules are removed from the manifest, including ones kept from an earlier run.
  - **New reporter options `include` and `exclude`** on `@describe-me/vitest/reporter`, with the same effect on the manifest. Without the plugin the setup file does not know them, so those tests are still recorded.
  - Concurrent tests (`test.concurrent`, `describe.concurrent`, `sequence.concurrent`) are not recorded, since they would share one recorder. The setup file warns once per file.
  - The plugin hands its runtime options to the setup files through Vitest's `provide` / `inject` under the key `'describe-me'`, which `@describe-me/vitest` declares on Vitest's `ProvidedContext`. Do not provide that key yourself.
  - `@describe-me/vitest` now depends on `picomatch` (already installed with Vitest).

  No exports added or removed.

- [#25](https://github.com/grzehub/describe-me/pull/25) [`c877e0e`](https://github.com/grzehub/describe-me/commit/c877e0edddf20805814b3872088ad68272de8b1a) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Stylesheets are stored once instead of inside every snapshot.

  - The reporter moves every captured stylesheet of 256 characters or more out of the snapshot into `styles/<hash>.css` in the output directory. Sheets are split between top-level rules into chunks of about 4 KB, and the snapshot keeps a reference (`describe-me-style:<hash>+<hash>…`). A large styled-components `<style data-styled>` sheet that grows from test to test shares most of its chunks, so each rule is stored about once. Smaller sheets stay inline.
  - Garbage collection after each run removes unreferenced snapshots, then unreferenced style chunks, then assets that neither a snapshot nor a style chunk refers to. Fonts and images used only from CSS are kept.
  - The viewer loads each chunk once per session and shares rrweb's CSS processing between the stage and the thumbnails.
  - **New export (`@describe-me/core`):** `STYLE_URL_PREFIX` (`'describe-me-style:'`), the prefix of style references inside stored snapshots.
  - **Output format change:** snapshot file names change, so the first run after upgrading rewrites them and garbage-collects the old ones. The viewer still reads output written by 0.4. The 0.4 viewer cannot read this output (frames show without their stylesheets), so upgrade `describe-me` together with `@describe-me/vitest`.

- [#27](https://github.com/grzehub/describe-me/pull/27) [`9cc05eb`](https://github.com/grzehub/describe-me/commit/9cc05eb64a9490916596129c27bebb0afbc3318a) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Testing Library adapter fixes: `fireEvent` records frames, `afterEach(cleanup)` and fake timers no longer spoil the closing frame, and `renderHook` files are unmounted.

  - **`fireEvent` records a frame** (`@describe-me/react/testing-library`). The function and every method (`fireEvent.click`, `fireEvent.change`, …) are recording wrappers with the same signatures. One call is one frame, labelled like `click(button "Save")` or `change(text "Name", "hello")`. Only `fireEvent` from `@testing-library/react` is covered.
  - **`cleanup` takes the closing frame before it unmounts** (`@describe-me/react/testing-library`). `afterEach(cleanup)` in a test file no longer records an empty page. Called in the middle of a test, it leaves a `before cleanup()` step once the test records again.
  - **`renderHook` files are unmounted.** The adapter registers its unmount when it is imported, not on the first `render`, so a file that only uses `renderHook` no longer leaves trees mounted. `renderHook` still records no frames.
  - **No empty closing frames.** The closing frame is skipped when the page shows nothing, for example after `unmount()`.
  - **Fake timers are safe.** The recorder keeps the real `setTimeout` and `performance`, so `vi.useFakeTimers()` left on no longer hangs a `step()` or the closing frame until the timeout, and frame times stay real.
  - **Act warnings are back** (`@describe-me/vitest/setup-dom`). Switching off Testing Library's auto-cleanup also skipped its `IS_REACT_ACT_ENVIRONMENT` setup, which silenced React's "not wrapped in act(...)" warnings. The setup file sets the flag under Testing Library's own conditions (Vitest globals). The warnings you see are the ones you get without describe-me. This is not a regression.
  - **`@testing-library/user-event` is really optional.** The DOM setup file loads it dynamically and skips the patch when it is missing.
  - **The render redirect finds the adapter by its installed path.** Test files under a `packages/react/` directory of your own repository are now redirected and recorded.
  - **New export `elementLabel`** (`@describe-me/core`) names a DOM element for a frame label, e.g. `button "Save"`. It moved from `@describe-me/vitest`, where it was internal.

  No exports removed. `cleanup` and `fireEvent` keep their names and signatures.

- [#37](https://github.com/grzehub/describe-me/pull/37) [`ad824ba`](https://github.com/grzehub/describe-me/commit/ad824ba91f52a4d442b1106c6fae01e5b3747af2) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Test ids survive edits to the test file, and the viewer gets history, search, collapsible suites and source order.

  - **`ManifestTest.id` changes meaning** (`@describe-me/core/types`). The reporter writes a stable id: the first 12 hex characters of a SHA-1 of the module path, the suite path, the test name and, for a name repeated in the same suite, its occurrence. It stays the same when other tests are added, removed or reordered, and on other machines. Renaming a test or moving it to another suite or file changes it. `ManifestDiagnostics.anonymous[].testId` holds the same id. Tools that matched manifest ids with Vitest's `TestCase.id` should read `vitestId`.
  - **New field `ManifestTest.vitestId`** (`@describe-me/core/types`): Vitest's `TestCase.id` in the run that recorded the test. Absent in manifests written before this version.
  - The first run after the upgrade gives every test in the manifest its new id, including tests kept from an earlier run, and keeps the old id as `vitestId`.
  - **Old links keep working.** A `#test=` link with a Vitest id opens its test, and the viewer rewrites the link to the new id.
  - **Back and Forward** move between the tests and overviews you opened. Stepping through frames and changing the viewport update the link without adding history entries.
  - **The sidebar follows source order.** A test declared after a nested `describe` is listed after it, not above it.
  - **A search field** at the top of the sidebar filters tests by name, suite, file and component. Every word must match. `/` focuses it, Esc clears it, Enter or ↓ opens the first match.
  - **Files and `describe` blocks collapse** with the arrow next to them. The viewer remembers this per project in the browser's local storage.
  - **↑ and ↓** move through the tests the sidebar shows, in its order.

  No exports added or removed.

- [#20](https://github.com/grzehub/describe-me/pull/20) [`940d49f`](https://github.com/grzehub/describe-me/commit/940d49f9b565cb32da2461d6086dc60775af8fc4) Thanks [@grzehub](https://github.com/grzehub)! - `describe-me` no longer ships its own Vite. `vite` moved from `dependencies` to `peerDependencies` (`^6.4.0 || ^7.0.0 || ^8.0.0`), so the viewer and CLI run on your project's Vite and a project on Vite 6 or 7 no longer installs a second, nested Vite 8. pnpm and npm install the peer automatically; with yarn, add `vite` to your `devDependencies` (Vitest requires it anyway). `describe-me` now declares `engines.node: ^20.16.0 || >=22.4.0`; the effective floor is whatever your Vite version requires.

  Peer dependency ranges now have upper bounds instead of open-ended `>=` ranges:

  - `@describe-me/react`: `react` `^18.0.0 || ^19.0.0`, `@testing-library/react` `^16.0.0` (optional), `vitest-browser-react` `^2.0.0` (optional).
  - `@describe-me/vitest`: `vitest` `^4.0.0 || ^5.0.0`, `typescript` `^5.0.0 || ^6.0.0` (optional; TypeScript 7 has no JS compiler API), `@testing-library/user-event` `^14.0.0` (optional).

### Patch Changes

- [#40](https://github.com/grzehub/describe-me/pull/40) [`3586e50`](https://github.com/grzehub/describe-me/commit/3586e503347ae0f4fc14f230ec1891d3b662ac8b) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Documentation for the limits of recording in jsdom (positioned popovers, fonts, canvas, concurrent tests) and for the viewer (search, collapsing, keyboard, viewport sizes, links). No code or export changes.
- Updated dependencies [[`ea1f5ea`](https://github.com/grzehub/describe-me/commit/ea1f5ead71b78e0a736b06a34637576b2f215be0), [`993012b`](https://github.com/grzehub/describe-me/commit/993012babf8dc61727198729111619f8a5a5562f), [`fae43ef`](https://github.com/grzehub/describe-me/commit/fae43ef9e1780091839ff4d968435b3d436bebfe), [`26d38dc`](https://github.com/grzehub/describe-me/commit/26d38dc3561436e5bf4b4c27b48de2be81eb1bae), [`c0cadfd`](https://github.com/grzehub/describe-me/commit/c0cadfd0f0c3072b4fa6bfc534e34b65d5e159d7), [`48cbc2a`](https://github.com/grzehub/describe-me/commit/48cbc2ab5071494328a252659a1514c914fa5ad5), [`c877e0e`](https://github.com/grzehub/describe-me/commit/c877e0edddf20805814b3872088ad68272de8b1a), [`9cc05eb`](https://github.com/grzehub/describe-me/commit/9cc05eb64a9490916596129c27bebb0afbc3318a), [`ad824ba`](https://github.com/grzehub/describe-me/commit/ad824ba91f52a4d442b1106c6fae01e5b3747af2)]:
  - @describe-me/core@0.5.0

## 0.5.0-next.3

### Minor Changes

- [#33](https://github.com/grzehub/describe-me/pull/33) [`fae43ef`](https://github.com/grzehub/describe-me/commit/fae43ef9e1780091839ff4d968435b3d436bebfe) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - The reporter lists the font families that frames use but nothing loads, and the hosts that frames load stylesheets from.

  - **New manifest fields** `Manifest.fontsMissing` (`FontMissing[]` with `family`, `tests` and `testId`, the first test that misses it) and `Manifest.remoteStylesheets` (`RemoteStylesheet[]` with `host` and `frames`). Both types are exported from `@describe-me/core` and `@describe-me/core/types`. Manifests written before this version do not have them, which counts as empty.
  - **`ManifestDiagnostics` has two new required members**, `fontsMissing` and `remoteStylesheets`, which `manifestDiagnostics()` fills. Code that builds a `ManifestDiagnostics` object itself has to add them.
  - A family counts as missing when it is the first family of a `font-family` or `font` declaration, with `var()` followed, and it is neither a generic or system family nor loaded by an `@font-face` rule, Google Fonts, Bunny Fonts or Fontsource on jsDelivr, in the frame or in the preview head. A stylesheet from any other host turns the check off for that frame, or for every frame when the preview head links it. So Adobe Fonts and custom CDNs never cause false alarms.
  - The reporter prints one warning line for each list. The viewer's issues chip shows both, and each missing family links to its first test.

  No existing export is renamed or removed.

- [#37](https://github.com/grzehub/describe-me/pull/37) [`ad824ba`](https://github.com/grzehub/describe-me/commit/ad824ba91f52a4d442b1106c6fae01e5b3747af2) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Test ids survive edits to the test file, and the viewer gets history, search, collapsible suites and source order.

  - **`ManifestTest.id` changes meaning** (`@describe-me/core/types`). The reporter writes a stable id: the first 12 hex characters of a SHA-1 of the module path, the suite path, the test name and, for a name repeated in the same suite, its occurrence. It stays the same when other tests are added, removed or reordered, and on other machines. Renaming a test or moving it to another suite or file changes it. `ManifestDiagnostics.anonymous[].testId` holds the same id. Tools that matched manifest ids with Vitest's `TestCase.id` should read `vitestId`.
  - **New field `ManifestTest.vitestId`** (`@describe-me/core/types`): Vitest's `TestCase.id` in the run that recorded the test. Absent in manifests written before this version.
  - The first run after the upgrade gives every test in the manifest its new id, including tests kept from an earlier run, and keeps the old id as `vitestId`.
  - **Old links keep working.** A `#test=` link with a Vitest id opens its test, and the viewer rewrites the link to the new id.
  - **Back and Forward** move between the tests and overviews you opened. Stepping through frames and changing the viewport update the link without adding history entries.
  - **The sidebar follows source order.** A test declared after a nested `describe` is listed after it, not above it.
  - **A search field** at the top of the sidebar filters tests by name, suite, file and component. Every word must match. `/` focuses it, Esc clears it, Enter or ↓ opens the first match.
  - **Files and `describe` blocks collapse** with the arrow next to them. The viewer remembers this per project in the browser's local storage.
  - **↑ and ↓** move through the tests the sidebar shows, in its order.

  No exports added or removed.

### Patch Changes

- Updated dependencies [[`ea1f5ea`](https://github.com/grzehub/describe-me/commit/ea1f5ead71b78e0a736b06a34637576b2f215be0), [`fae43ef`](https://github.com/grzehub/describe-me/commit/fae43ef9e1780091839ff4d968435b3d436bebfe), [`ad824ba`](https://github.com/grzehub/describe-me/commit/ad824ba91f52a4d442b1106c6fae01e5b3747af2)]:
  - @describe-me/core@0.5.0-next.3

## 0.5.0-next.2

### Minor Changes

- [#30](https://github.com/grzehub/describe-me/pull/30) [`c0cadfd`](https://github.com/grzehub/describe-me/commit/c0cadfd0f0c3072b4fa6bfc534e34b65d5e159d7) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Render frame timing: an opt-in `renderFrame` option takes the render frame once async content has loaded, and frames keep the order the test asked for them.

  - **New plugin option `renderFrame`** (`@describe-me/vitest/plugin`): `'eager'` (default, unchanged), `'lazy'` or `{ pending: string, timeout?: number }`. `'lazy'` takes the render frame right before the test's next interaction (a user event, `step()`, `fireEvent`, `render`, `rerender`, `unmount` or `cleanup`), or at the end of the test. `{ pending }` takes it as soon as nothing matches the CSS selector and the page shows content, and falls back to `'lazy'` after `timeout` ms (default 2000). Every render frame follows it, `rerender` included. The plugin rejects any other value before tests run, and an invalid selector fails when the setup file loads.
  - **Frames keep call order.** A frame sits where its capture was called, not where it finished. A capture still running when its test ends is dropped, so an interaction or `step()` the test did not await no longer lands in the next test or hides its first action. `at` is still the time the snapshot was taken.
  - **New recorder methods** (`@describe-me/core`, also through `@describe-me/vitest`). `recorder.configure({ renderFrame })` is called by the setup files with the plugin's option. Without the plugin, call it in your own setup file, listed after describe-me's. `recorder.beforeInteraction()` takes a deferred render frame now, for adapters. `recorder.flush()` waits for captures in flight, takes a deferred render frame and resolves to whether it took one. `recorder.generation` identifies the current test.
  - **New types** (`@describe-me/core`): `RenderFrameMode` and `RecorderOptions`, and the field `CaptureOptions.generation`. Pass `recorder.generation` as read when an interaction began, and a capture from an earlier test is dropped.
  - The `'describe-me'` key on Vitest's `ProvidedContext` gains `renderFrame`.
  - `@describe-me/react`: `render`, `rerender`, `unmount`, `fireEvent` and `cleanup` take a deferred render frame before they change the page. Signatures are unchanged.

  No exports removed. With the default `'eager'`, a test that awaits its interactions records the same frames as before.

### Patch Changes

- Updated dependencies [[`c0cadfd`](https://github.com/grzehub/describe-me/commit/c0cadfd0f0c3072b4fa6bfc534e34b65d5e159d7)]:
  - @describe-me/core@0.5.0-next.2

## 0.5.0-next.1

### Minor Changes

- [#29](https://github.com/grzehub/describe-me/pull/29) [`26d38dc`](https://github.com/grzehub/describe-me/commit/26d38dc3561436e5bf4b4c27b48de2be81eb1bae) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Fonts and other page-level resources can be added to every replayed frame with the new `previewHead` option, and CSS files copied into `assets/` keep their fonts and images.

  - **New option `previewHead`** (`string`) on the plugin (`@describe-me/vitest/plugin`) and the reporter (`@describe-me/vitest/reporter`). It is HTML the viewer adds to the start of the `<head>` of every frame and thumbnail, like Storybook's `preview-head.html`. It never reaches the test page. Local files it links with `href` or `src` are copied into `assets/`, and so are the `url()` targets in its `<style>` blocks and `style` attributes. Remote URLs load from the network in the viewer. The reporter warns when it contains a `<script>`, because the viewer never runs scripts.
  - **New manifest field `Manifest.head`** (`@describe-me/core`): the preview head with local files as `describe-me-asset:` URLs. It is absent when `previewHead` is not set.
  - **New export `cssReferences()`** and its type `CssReference`, from `@describe-me/core` and the new entry point `@describe-me/core/css-references`. It lists the `url()` and `@import` references in CSS text with their positions. An unquoted URL runs until the closing parenthesis, so Google Fonts `css2` URLs, which contain semicolons, are read whole.
  - **Copied CSS files keep working.** When a project `.css` file is copied into `assets/`, its `url()` and `@import` targets are copied too and referenced by their stored names. A font declared in a linked `fonts.css` used to fail with a 404 in the viewer. Only fonts, images, cursors and CSS files are pulled in this way. Targets that cannot be found are listed in `assetsMissing`. CSS assets written by earlier versions stay as they are until their tests run again.
  - Garbage collection also keeps the assets the preview head refers to, and every file a kept CSS asset refers to.
  - The viewer waits up to 3 seconds for web fonts, then fits the stage and the thumbnails again, so the frame height matches the loaded font.

  No existing export changes.

### Patch Changes

- Updated dependencies [[`26d38dc`](https://github.com/grzehub/describe-me/commit/26d38dc3561436e5bf4b4c27b48de2be81eb1bae)]:
  - @describe-me/core@0.5.0-next.1

## 0.5.0-next.0

### Minor Changes

- [#21](https://github.com/grzehub/describe-me/pull/21) [`993012b`](https://github.com/grzehub/describe-me/commit/993012babf8dc61727198729111619f8a5a5562f) Thanks [@grzehub](https://github.com/grzehub)! - Deterministic snapshots: identical DOM is now stored once.

  - rrweb node ids restart at 1 for every capture and `rootId` is gone, so two captures of the same DOM serialize to the same text and share one file in `snapshots/`. Snapshot file names change: the first full run after upgrading rewrites them and garbage-collects the old ones.
  - **Type change (`@describe-me/core`):** `Frame.snapshot` is now `string` (the rrweb serialized document as JSON text) instead of `unknown`, so code reading `task.meta.describeMe` directly gets a string per frame. The reporter still accepts object snapshots from an older core; upgrade all `@describe-me/*` packages together.
  - Frames are compared by their exact serialized text. A change to an element's HTML `id` attribute now counts as a change (it used to be ignored).
  - `recorder.capture(..., { settle: false })` takes the snapshot and records the frame before it returns.

  No exports added or removed.

- [#24](https://github.com/grzehub/describe-me/pull/24) [`48cbc2a`](https://github.com/grzehub/describe-me/commit/48cbc2ab5071494328a252659a1514c914fa5ad5) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Tests that render nothing are left out, and new `include` / `exclude` options choose which test files are recorded.

  - **Empty tests are skipped.** A test that records no frame before the closing one (no recording `render`, no interaction, no `step()`) now costs nothing: `recorder.capture('end', …)` returns before settling or taking a snapshot, and the reporter leaves the test out of the manifest. This includes failed tests without frames. Vitest still reports the failure. A test that renders outside the recording `render` (for example with `createRoot` by hand) is now left out too. Call `step()` to keep it. The viewer also hides such tests, and modules left empty, in data written by older versions.
  - **Filtered runs keep documentation.** A test skipped in a run (`.only`, `-t`, `.skip`) keeps the entry the previous run recorded for it, when its id and full name match.
  - **New plugin options `include` and `exclude`** (`string | string[]`): globs relative to the Vitest root, matched with picomatch, dotfiles included. `exclude` wins. Tests in other files still run but are not recorded, and their modules are removed from the manifest, including ones kept from an earlier run.
  - **New reporter options `include` and `exclude`** on `@describe-me/vitest/reporter`, with the same effect on the manifest. Without the plugin the setup file does not know them, so those tests are still recorded.
  - Concurrent tests (`test.concurrent`, `describe.concurrent`, `sequence.concurrent`) are not recorded, since they would share one recorder. The setup file warns once per file.
  - The plugin hands its runtime options to the setup files through Vitest's `provide` / `inject` under the key `'describe-me'`, which `@describe-me/vitest` declares on Vitest's `ProvidedContext`. Do not provide that key yourself.
  - `@describe-me/vitest` now depends on `picomatch` (already installed with Vitest).

  No exports added or removed.

- [#25](https://github.com/grzehub/describe-me/pull/25) [`c877e0e`](https://github.com/grzehub/describe-me/commit/c877e0edddf20805814b3872088ad68272de8b1a) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Stylesheets are stored once instead of inside every snapshot.

  - The reporter moves every captured stylesheet of 256 characters or more out of the snapshot into `styles/<hash>.css` in the output directory. Sheets are split between top-level rules into chunks of about 4 KB, and the snapshot keeps a reference (`describe-me-style:<hash>+<hash>…`). A large styled-components `<style data-styled>` sheet that grows from test to test shares most of its chunks, so each rule is stored about once. Smaller sheets stay inline.
  - Garbage collection after each run removes unreferenced snapshots, then unreferenced style chunks, then assets that neither a snapshot nor a style chunk refers to. Fonts and images used only from CSS are kept.
  - The viewer loads each chunk once per session and shares rrweb's CSS processing between the stage and the thumbnails.
  - **New export (`@describe-me/core`):** `STYLE_URL_PREFIX` (`'describe-me-style:'`), the prefix of style references inside stored snapshots.
  - **Output format change:** snapshot file names change, so the first run after upgrading rewrites them and garbage-collects the old ones. The viewer still reads output written by 0.4. The 0.4 viewer cannot read this output (frames show without their stylesheets), so upgrade `describe-me` together with `@describe-me/vitest`.

- [#27](https://github.com/grzehub/describe-me/pull/27) [`9cc05eb`](https://github.com/grzehub/describe-me/commit/9cc05eb64a9490916596129c27bebb0afbc3318a) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Testing Library adapter fixes: `fireEvent` records frames, `afterEach(cleanup)` and fake timers no longer spoil the closing frame, and `renderHook` files are unmounted.

  - **`fireEvent` records a frame** (`@describe-me/react/testing-library`). The function and every method (`fireEvent.click`, `fireEvent.change`, …) are recording wrappers with the same signatures. One call is one frame, labelled like `click(button "Save")` or `change(text "Name", "hello")`. Only `fireEvent` from `@testing-library/react` is covered.
  - **`cleanup` takes the closing frame before it unmounts** (`@describe-me/react/testing-library`). `afterEach(cleanup)` in a test file no longer records an empty page. Called in the middle of a test, it leaves a `before cleanup()` step once the test records again.
  - **`renderHook` files are unmounted.** The adapter registers its unmount when it is imported, not on the first `render`, so a file that only uses `renderHook` no longer leaves trees mounted. `renderHook` still records no frames.
  - **No empty closing frames.** The closing frame is skipped when the page shows nothing, for example after `unmount()`.
  - **Fake timers are safe.** The recorder keeps the real `setTimeout` and `performance`, so `vi.useFakeTimers()` left on no longer hangs a `step()` or the closing frame until the timeout, and frame times stay real.
  - **Act warnings are back** (`@describe-me/vitest/setup-dom`). Switching off Testing Library's auto-cleanup also skipped its `IS_REACT_ACT_ENVIRONMENT` setup, which silenced React's "not wrapped in act(...)" warnings. The setup file sets the flag under Testing Library's own conditions (Vitest globals). The warnings you see are the ones you get without describe-me. This is not a regression.
  - **`@testing-library/user-event` is really optional.** The DOM setup file loads it dynamically and skips the patch when it is missing.
  - **The render redirect finds the adapter by its installed path.** Test files under a `packages/react/` directory of your own repository are now redirected and recorded.
  - **New export `elementLabel`** (`@describe-me/core`) names a DOM element for a frame label, e.g. `button "Save"`. It moved from `@describe-me/vitest`, where it was internal.

  No exports removed. `cleanup` and `fireEvent` keep their names and signatures.

- [#20](https://github.com/grzehub/describe-me/pull/20) [`940d49f`](https://github.com/grzehub/describe-me/commit/940d49f9b565cb32da2461d6086dc60775af8fc4) Thanks [@grzehub](https://github.com/grzehub)! - `describe-me` no longer ships its own Vite. `vite` moved from `dependencies` to `peerDependencies` (`^6.4.0 || ^7.0.0 || ^8.0.0`), so the viewer and CLI run on your project's Vite and a project on Vite 6 or 7 no longer installs a second, nested Vite 8. pnpm and npm install the peer automatically; with yarn, add `vite` to your `devDependencies` (Vitest requires it anyway). `describe-me` now declares `engines.node: ^20.16.0 || >=22.4.0`; the effective floor is whatever your Vite version requires.

  Peer dependency ranges now have upper bounds instead of open-ended `>=` ranges:

  - `@describe-me/react`: `react` `^18.0.0 || ^19.0.0`, `@testing-library/react` `^16.0.0` (optional), `vitest-browser-react` `^2.0.0` (optional).
  - `@describe-me/vitest`: `vitest` `^4.0.0 || ^5.0.0`, `typescript` `^5.0.0 || ^6.0.0` (optional; TypeScript 7 has no JS compiler API), `@testing-library/user-event` `^14.0.0` (optional).

### Patch Changes

- Updated dependencies [[`993012b`](https://github.com/grzehub/describe-me/commit/993012babf8dc61727198729111619f8a5a5562f), [`48cbc2a`](https://github.com/grzehub/describe-me/commit/48cbc2ab5071494328a252659a1514c914fa5ad5), [`c877e0e`](https://github.com/grzehub/describe-me/commit/c877e0edddf20805814b3872088ad68272de8b1a), [`9cc05eb`](https://github.com/grzehub/describe-me/commit/9cc05eb64a9490916596129c27bebb0afbc3318a)]:
  - @describe-me/core@0.5.0-next.0

## 0.4.0

### Minor Changes

- [#18](https://github.com/grzehub/describe-me/pull/18) [`5c032a3`](https://github.com/grzehub/describe-me/commit/5c032a383a575f35abf2f7df8b1135e743e31203) Thanks [@grzehub](https://github.com/grzehub)! - Components are named after their export. An anonymous `forwardRef`, a `memo(forwardRef(…))` or a styled component exported as `Text` used to be recorded as `Anonymous` or `styled.p`, which left it out of the component overview. The plugin now appends a few lines to every project module (not tests, not node_modules) that register its top-level exports on `globalThis`; the adapter names a component after its export and records the file that defines it, and the reporter reads its props from that file. Props are also read through `forwardRef(…)` and `memo(…)` (defaults included), from generic polymorphic components and from styled-components 6. Switch it off with `describeMe({ registerExports: false })`.

  Project assets (images, videos, local fonts, CSS `url()`s) are copied into `.describe-me/assets/` and load in `describe-me dev` and in the static build, instead of pointing at the test page's origin (`http://localhost:3000` in jsdom), which is gone once the tests end. Paths that cannot be found are listed in `manifest.assetsMissing`.

  In jsdom, styled-components (5 and later) is loaded from its browser build, together with jest-styled-components, because the Node build's `createGlobalStyle` never inserts its CSS on the client and global resets and fonts were missing from every snapshot. Switch it off with `describeMe({ styledComponentsBrowserBuild: false })`.

  The reporter prints, and the viewer lists behind an "issues" chip, what could not be documented: anonymous components, components without props docs, missing assets.

  New public exports, nothing renamed or removed:

  - `@describe-me/core`: `describeComponentType()`, `manifestDiagnostics()` (also as `@describe-me/core/diagnostics`), the `RegisteredExport` and `ManifestDiagnostics` types, the `EXPORT_REGISTRY_KEY`, `ASSET_URL_PREFIX` and `ANONYMOUS_COMPONENT` constants, `ComponentInfo.file`, `TestRecord.origin` and `Manifest.assetsMissing`.
  - `@describe-me/vitest/plugin`: the `registerExports` and `styledComponentsBrowserBuild` options.

### Patch Changes

- Updated dependencies [[`5c032a3`](https://github.com/grzehub/describe-me/commit/5c032a383a575f35abf2f7df8b1135e743e31203)]:
  - @describe-me/core@0.4.0

## 0.3.0

### Minor Changes

- [#16](https://github.com/grzehub/describe-me/pull/16) [`3c63ec9`](https://github.com/grzehub/describe-me/commit/3c63ec9ae102b59c0262ebcc96552655bebc5742) Thanks [@grzehub](https://github.com/grzehub)! - Record tests that run in jsdom, not only in browser mode. `describeMe()` detects the environment: without `test.browser.enabled` it redirects `@testing-library/react` to the recording adapter (including imports from your own `test-utils`), records a frame after every `@testing-library/user-event` call, turns on `test.css` and switches Testing Library's auto-cleanup off so the component is unmounted only after the closing frame. Override the detection with `describeMe({ environment: 'browser' | 'dom' })`.

  New public exports, nothing renamed or removed:

  - `@describe-me/react/testing-library` — synchronous drop-in `render` for `@testing-library/react`. `vitest-browser-react` and `@testing-library/react` are now both optional peers.
  - `@describe-me/vitest/setup-dom` — the jsdom setup file. `@testing-library/user-event` is a new optional peer.
  - `@describe-me/vitest/plugin` — the `environment` option and the `DescribeMeEnvironment` type.
  - `@describe-me/core` — `recorder.capture()` takes `{ settle: false }` to snapshot synchronously, `recorder.onTeardown()` / `recorder.teardown()`, and the `CaptureOptions` type.

  The plugin now fails with a clear error when the recording adapter cannot be resolved, instead of silently falling back to the original `render`.

### Patch Changes

- Updated dependencies [[`3c63ec9`](https://github.com/grzehub/describe-me/commit/3c63ec9ae102b59c0262ebcc96552655bebc5742)]:
  - @describe-me/core@0.3.0

## 0.2.0

### Patch Changes

- Updated dependencies []:
  - @describe-me/core@0.2.0

## 0.1.1

### Patch Changes

- Updated dependencies [[`b5fbd45`](https://github.com/grzehub/describe-me/commit/b5fbd45aae1076b0db68adb57c3f256596a4a1e6)]:
  - @describe-me/core@0.1.1

## 0.1.0

### Minor Changes

- [#10](https://github.com/grzehub/describe-me/pull/10) [`92fb3ba`](https://github.com/grzehub/describe-me/commit/92fb3ba1a3fe58bd6cfa31a3ba8c879b1fa861be) Thanks [@grzehub](https://github.com/grzehub)! - First public release. Living component documentation generated from Vitest
  browser-mode tests: a recorder that captures a DOM frame after every render,
  interaction and `step()`, a Vitest plugin that wires it up in one line, a
  reporter that reads component props from TypeScript, and the `describe-me` CLI
  with a viewer (`dev`) and a static site build (`build`). React only for now.

### Patch Changes

- Updated dependencies [[`92fb3ba`](https://github.com/grzehub/describe-me/commit/92fb3ba1a3fe58bd6cfa31a3ba8c879b1fa861be)]:
  - @describe-me/core@0.1.0
