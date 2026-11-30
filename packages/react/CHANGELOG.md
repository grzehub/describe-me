# @describe-me/react

## 0.13.0

### Patch Changes

- Updated dependencies [[`da3c294`](https://github.com/grzehub/describe-me/commit/da3c29475bd62bba0ce755c7a732d14fa105b5b4)]:
  - @describe-me/vitest@0.13.0
  - @describe-me/core@0.13.0

## 0.12.2

### Patch Changes

- Updated dependencies [[`9761923`](https://github.com/grzehub/describe-me/commit/9761923bae55f4f412fffd3066131108a3412423)]:
  - @describe-me/core@0.12.2
  - @describe-me/vitest@0.12.2

## 0.12.1

### Patch Changes

- Updated dependencies [[`5e8913d`](https://github.com/grzehub/describe-me/commit/5e8913db94e8586e1cc01dfdada94c5b64f6e332)]:
  - @describe-me/vitest@0.12.1
  - @describe-me/core@0.12.1

## 0.12.0

### Minor Changes

- [#123](https://github.com/grzehub/describe-me/pull/123) [`bb1b669`](https://github.com/grzehub/describe-me/commit/bb1b66968d84c4e35f2772a2a48af1f9f30247df) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Frames show hover and focus. Each frame records which elements were in `:hover`, `:focus`, `:focus-visible` and `:focus-within`, and the viewer replays them on the stage, in the overview, in frame links and in static builds. In browser mode the browser decides, and a hover shows only while `hover()` is the test's last pointer gesture. In jsdom and other DOM environments `hover()`, `unhover()`, the clicks and the enter, over, leave and out events of `fireEvent` move the hover, and `:focus-visible` follows a text field or the last keyboard gesture. `:active` is not recorded. Frames recorded before 0.12 replay as before.

  `@describe-me/core/types` exports `PSEUDO_STATES_ATTRIBUTE`, the attribute that holds the states in a stored snapshot, and the types `PseudoState`, `RecorderEnvironment` and `GestureKind`. `RecorderOptions` takes `environment`, which the setup files set. Adapters report gestures with `recorder.noteGesture(kind, target?)`. The recorder protocol is 3, so all describe-me packages must be on 0.12 together.

### Patch Changes

- Updated dependencies [[`bb1b669`](https://github.com/grzehub/describe-me/commit/bb1b66968d84c4e35f2772a2a48af1f9f30247df), [`c647ac5`](https://github.com/grzehub/describe-me/commit/c647ac5b2ac24a007adbded9eed65c70d09ec95f)]:
  - @describe-me/core@0.12.0
  - @describe-me/vitest@0.12.0

## 0.11.0

### Patch Changes

- Updated dependencies [[`06219e2`](https://github.com/grzehub/describe-me/commit/06219e27f53f01ed39d87cb390479e7b658bac0f)]:
  - @describe-me/vitest@0.11.0
  - @describe-me/core@0.11.0

## 0.10.0

### Patch Changes

- Updated dependencies [[`71a008c`](https://github.com/grzehub/describe-me/commit/71a008ca85bd06eecaf576674fbaccd18ff601ca), [`73474c5`](https://github.com/grzehub/describe-me/commit/73474c59dc261149d908e324b0641bf3070c0542)]:
  - @describe-me/vitest@0.10.0
  - @describe-me/core@0.10.0

## 0.9.0

### Patch Changes

- Updated dependencies [[`e0c80ad`](https://github.com/grzehub/describe-me/commit/e0c80ada45a7fd6607157655f40371a80a57b494), [`541cc2d`](https://github.com/grzehub/describe-me/commit/541cc2d6d78d60e29c209de743aa19d244489b18), [`1c676fc`](https://github.com/grzehub/describe-me/commit/1c676fcce1ea58eb0f75291a1e92b14e08caf498), [`753a3ee`](https://github.com/grzehub/describe-me/commit/753a3ee1869d334c9656086599be6df425e4c7c8), [`f26afe9`](https://github.com/grzehub/describe-me/commit/f26afe96ae463b44cb9195d3eb4f8d9b106290b3), [`cead9e2`](https://github.com/grzehub/describe-me/commit/cead9e2872c09e6e43f91a880cc5e10168ba7afa)]:
  - @describe-me/core@0.9.0
  - @describe-me/vitest@0.9.0

## 0.8.0

### Patch Changes

- Updated dependencies [[`5c922ee`](https://github.com/grzehub/describe-me/commit/5c922ee5b09a50b36ca85a4c2dace19cc4e29567)]:
  - @describe-me/vitest@0.8.0
  - @describe-me/core@0.8.0

## 0.7.0

### Patch Changes

- Updated dependencies [[`eb691d4`](https://github.com/grzehub/describe-me/commit/eb691d4a8f27eb1e061f7fec765379c579cf48d4), [`7b64ddd`](https://github.com/grzehub/describe-me/commit/7b64ddde00c6924cfab2f2e1a903517e8ea8250f)]:
  - @describe-me/vitest@0.7.0
  - @describe-me/core@0.7.0

## 0.6.1

### Patch Changes

- Updated dependencies [[`0bbadf6`](https://github.com/grzehub/describe-me/commit/0bbadf6d11fcf82363359584a907db4da488521c)]:
  - @describe-me/vitest@0.6.1
  - @describe-me/core@0.6.1

## 0.6.0

### Minor Changes

- [#70](https://github.com/grzehub/describe-me/pull/70) [`fdb8a2b`](https://github.com/grzehub/describe-me/commit/fdb8a2bb79651478b98b602a71564fd9001109e4) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Live preview runtime. `createLiveServer({ root, configFile?, port? })` from the new `@describe-me/vitest/live` starts a second Vite dev server on the project's own Vitest config. Its page imports one test file in the browser, with `vitest`, the render modules, `vitest/browser` and `@describe-me/vitest` swapped for shims. It runs the test's `beforeAll` and `beforeEach` hooks and its body, and stops at the first render. The component stays mounted and live, and nothing after the render runs.

  - New entry points, used by the live preview and not for import in tests: `@describe-me/core/live`, `@describe-me/vitest/live-runtime`, `@describe-me/react/live` and `@describe-me/react/live-testing-library`.
  - `@describe-me/core/types` adds `LiveStatus`, `LiveReport`, `LiveMessage`, `LIVE_MESSAGE_SOURCE` and `LIVE_PROTOCOL`.
  - `describeMe()` exposes `api.live.protocol`. While `createLiveServer()` loads the config, it adds no setup file, reporter or recording redirect and serves the live page instead. Test runs do not change.
  - The manifest has a new field, `configFile`: the config file of the run, relative to `root`.
  - `@describe-me/react` peers on `react-dom` `^18.0.0 || ^19.0.0`.

### Patch Changes

- Updated dependencies [[`fdb8a2b`](https://github.com/grzehub/describe-me/commit/fdb8a2bb79651478b98b602a71564fd9001109e4), [`39ede6d`](https://github.com/grzehub/describe-me/commit/39ede6dcf0569c7245acc231cfa27330aa968e38), [`dcafdb6`](https://github.com/grzehub/describe-me/commit/dcafdb63b6e720e016a29ee532bac7d5e584c9dc)]:
  - @describe-me/core@0.6.0
  - @describe-me/vitest@0.6.0

## 0.5.4

### Patch Changes

- [#66](https://github.com/grzehub/describe-me/pull/66) [`1b27eca`](https://github.com/grzehub/describe-me/commit/1b27ecac9d21d5a3940bd7027139282f56665e4b) Thanks [@grzehub](https://github.com/grzehub)! - The package pages on npm point at the docs site. Every README opens with a link to the docs and the two live example viewers, explains which package you need, and shares one quick start. The details moved to the docs pages they link. The package descriptions and keywords are aligned, and `visual testing` is gone from the keywords because describe-me does no visual regression testing.
- Updated dependencies [[`1b27eca`](https://github.com/grzehub/describe-me/commit/1b27ecac9d21d5a3940bd7027139282f56665e4b)]:
  - @describe-me/vitest@0.5.4
  - @describe-me/core@0.5.4

## 0.5.3

### Patch Changes

- [#64](https://github.com/grzehub/describe-me/pull/64) [`98e748e`](https://github.com/grzehub/describe-me/commit/98e748ecd8ab27d4ea866b6bcfb88ec76c20fbbe) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - In jsdom, recording no longer hides React act warnings.

  - **User-event frames take no wait under Testing Library** (`@describe-me/vitest`). With `@testing-library/react` loaded, the frame of a `@testing-library/user-event` call is taken as soon as the call resolves. Testing Library already runs each event in `act()` and drains a macrotask before the call returns, so the DOM is committed. In 0.5.2 the recorder waited one more macrotask with React's act flag off. An update that landed in that wait did not warn, while a run without describe-me warned. The frame shows the page as the test's next line sees it, so an update that lands one macrotask after the call is no longer in it. Without `@testing-library/react`, and in browser mode, user-event frames still wait one macrotask.
  - **The Testing Library entry tells the setup file** (`@describe-me/react`). Importing `@describe-me/react/testing-library` leaves a check on `globalThis`. The check holds while `@testing-library/dom` keeps the `asyncWrapper` that `@testing-library/react` configured. Mixed package versions fall back to the wait.

  The recorder still waits one macrotask, with the act flag off, after a `step()`, before the closing frame, and before a `lazy` or `{ pending }` render frame that is still held back when the test ends. Warnings can still differ there. No exports change.

- Updated dependencies [[`98e748e`](https://github.com/grzehub/describe-me/commit/98e748ecd8ab27d4ea866b6bcfb88ec76c20fbbe)]:
  - @describe-me/vitest@0.5.3
  - @describe-me/core@0.5.3

## 0.5.2

### Patch Changes

- Updated dependencies [[`de9aad9`](https://github.com/grzehub/describe-me/commit/de9aad9c5070af81a22e9e3119c6b2712093bb40), [`effa0e6`](https://github.com/grzehub/describe-me/commit/effa0e6c90fe85f490a71321189257de1ae4fc74), [`efcd9e9`](https://github.com/grzehub/describe-me/commit/efcd9e9f052ecaee2bf4298b415b3053399c1fcd), [`460d699`](https://github.com/grzehub/describe-me/commit/460d6995fd1d44d9b75e45b53857867bf83ad8d8)]:
  - @describe-me/core@0.5.2
  - @describe-me/vitest@0.5.2

## 0.5.1

### Patch Changes

- [#49](https://github.com/grzehub/describe-me/pull/49) [`2130974`](https://github.com/grzehub/describe-me/commit/2130974e4a926bd8470c90fb8d0e413c009b57b0) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Docs.

  - **One version for every describe-me package.** Each package README says to install and upgrade them together.
  - **`describe-me build` and the network.** The viewer README names the font hosts `build` contacts, what an unreachable host costs, and how `--no-vendor-fonts` keeps the build offline.

  No code or API changes.

- [#42](https://github.com/grzehub/describe-me/pull/42) [`75e9837`](https://github.com/grzehub/describe-me/commit/75e983729c68dd157619f1c7ab7601b70612bdd9) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - A guard against mixed describe-me versions in one project.

  - **A clear error instead of `is not a function`** (`@describe-me/core`). The shared test recorder carries a protocol number, `recorder.protocol`. When a copy of `@describe-me/core` finds a recorder that a copy with another protocol created, importing it throws "describe-me: all describe-me packages must be on the same version…". A recorder created by 0.5.0 is accepted. One created by 0.4 is not, so `@describe-me/react` 0.5.1 with `@describe-me/vitest` 0.4 fails every test file with that message.
  - **The manifest names its writer** (`@describe-me/core`, `@describe-me/vitest`). `manifest.json` gets `generator: { name, version }`, the reporter package and its version. The type is `Manifest.generator?: ManifestGenerator`, absent in manifests written before 0.5.1.
  - **The viewer warns about data from another version** (`describe-me`). A banner under the header names both versions when their major.minor differs. Data without `generator` shows no banner, because this viewer reads everything written before 0.5.1.
  - **Peer dependencies between the packages** (`@describe-me/react`, `@describe-me/vitest`). `@describe-me/react` peers on `@describe-me/vitest`, and `@describe-me/vitest` has an optional peer on `describe-me`. Both ranges start at this release (`^0.5.1`), so the package manager reports a mix at install time.

  Added: the `ManifestGenerator` type (`@describe-me/core`, `@describe-me/core/types`) and the read-only `recorder.protocol`. Nothing removed or renamed.

- Updated dependencies [[`2130974`](https://github.com/grzehub/describe-me/commit/2130974e4a926bd8470c90fb8d0e413c009b57b0), [`43d8a2e`](https://github.com/grzehub/describe-me/commit/43d8a2e43178be0639b905fd91591ef6b3d30c76), [`63a2761`](https://github.com/grzehub/describe-me/commit/63a27619480ec413e88c95c3cc54e2ba987ea221), [`75e9837`](https://github.com/grzehub/describe-me/commit/75e983729c68dd157619f1c7ab7601b70612bdd9)]:
  - @describe-me/core@0.5.1
  - @describe-me/vitest@0.5.1

## 0.5.0

### Minor Changes

- [#36](https://github.com/grzehub/describe-me/pull/36) [`ea1f5ea`](https://github.com/grzehub/describe-me/commit/ea1f5ead71b78e0a736b06a34637576b2f215be0) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Component naming: a test whose root element is a provider, a fragment, `Suspense`, a host element or a component defined in the test file is documented under the first project component it renders.

  - **How the name is found** (`@describe-me/react`, both entry points). A root the plugin registered keeps its name. Otherwise `render` and `rerender` look for the first registered component among the root's `children` and other element props (never `fallback`), then in the tree React mounted under the root element, skipping `Suspense` fallbacks. With a `wrapper`, the wrapper's own components are never picked. When nothing is found, or React internals are missing, the root keeps its own name. The lookup is synchronous and bounded, and registered roots skip it.
  - **Props come from that component.** `ComponentInfo.props` and the render frame's `meta.props` hold the props the named component received, not the root element's. Props coverage and the render frame label follow, for example `<Badge tone="danger" />` instead of `<ThemeProvider />`. Tests that showed `ThemeProvider`, another provider or `Anonymous` move to the component they render.
  - **`rerender` names the component too.** A test that starts with `render(<></>)` and rerenders a component is documented under that component.
  - **`recorder.setComponent()` can replace a weak name** (`@describe-me/core`, also exported by `@describe-me/vitest`). It replaces `Anonymous` with a named component, and a component without `file` with one that has a `file`. Otherwise the first call in a test still wins. For a `wrapper` that ignores `children`, call `recorder.setComponent({ name, props })` after `render`.

  No exports added or removed.

- [#30](https://github.com/grzehub/describe-me/pull/30) [`c0cadfd`](https://github.com/grzehub/describe-me/commit/c0cadfd0f0c3072b4fa6bfc534e34b65d5e159d7) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Render frame timing: an opt-in `renderFrame` option takes the render frame once async content has loaded, and frames keep the order the test asked for them.

  - **New plugin option `renderFrame`** (`@describe-me/vitest/plugin`): `'eager'` (default, unchanged), `'lazy'` or `{ pending: string, timeout?: number }`. `'lazy'` takes the render frame right before the test's next interaction (a user event, `step()`, `fireEvent`, `render`, `rerender`, `unmount` or `cleanup`), or at the end of the test. `{ pending }` takes it as soon as nothing matches the CSS selector and the page shows content, and falls back to `'lazy'` after `timeout` ms (default 2000). Every render frame follows it, `rerender` included. The plugin rejects any other value before tests run, and an invalid selector fails when the setup file loads.
  - **Frames keep call order.** A frame sits where its capture was called, not where it finished. A capture still running when its test ends is dropped, so an interaction or `step()` the test did not await no longer lands in the next test or hides its first action. `at` is still the time the snapshot was taken.
  - **New recorder methods** (`@describe-me/core`, also through `@describe-me/vitest`). `recorder.configure({ renderFrame })` is called by the setup files with the plugin's option. Without the plugin, call it in your own setup file, listed after describe-me's. `recorder.beforeInteraction()` takes a deferred render frame now, for adapters. `recorder.flush()` waits for captures in flight, takes a deferred render frame and resolves to whether it took one. `recorder.generation` identifies the current test.
  - **New types** (`@describe-me/core`): `RenderFrameMode` and `RecorderOptions`, and the field `CaptureOptions.generation`. Pass `recorder.generation` as read when an interaction began, and a capture from an earlier test is dropped.
  - The `'describe-me'` key on Vitest's `ProvidedContext` gains `renderFrame`.
  - `@describe-me/react`: `render`, `rerender`, `unmount`, `fireEvent` and `cleanup` take a deferred render frame before they change the page. Signatures are unchanged.

  No exports removed. With the default `'eager'`, a test that awaits its interactions records the same frames as before.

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

- Updated dependencies [[`ea1f5ea`](https://github.com/grzehub/describe-me/commit/ea1f5ead71b78e0a736b06a34637576b2f215be0), [`993012b`](https://github.com/grzehub/describe-me/commit/993012babf8dc61727198729111619f8a5a5562f), [`fae43ef`](https://github.com/grzehub/describe-me/commit/fae43ef9e1780091839ff4d968435b3d436bebfe), [`26d38dc`](https://github.com/grzehub/describe-me/commit/26d38dc3561436e5bf4b4c27b48de2be81eb1bae), [`c0cadfd`](https://github.com/grzehub/describe-me/commit/c0cadfd0f0c3072b4fa6bfc534e34b65d5e159d7), [`48cbc2a`](https://github.com/grzehub/describe-me/commit/48cbc2ab5071494328a252659a1514c914fa5ad5), [`c877e0e`](https://github.com/grzehub/describe-me/commit/c877e0edddf20805814b3872088ad68272de8b1a), [`9cc05eb`](https://github.com/grzehub/describe-me/commit/9cc05eb64a9490916596129c27bebb0afbc3318a), [`ad824ba`](https://github.com/grzehub/describe-me/commit/ad824ba91f52a4d442b1106c6fae01e5b3747af2)]:
  - @describe-me/core@0.5.0

## 0.5.0-next.3

### Minor Changes

- [#36](https://github.com/grzehub/describe-me/pull/36) [`ea1f5ea`](https://github.com/grzehub/describe-me/commit/ea1f5ead71b78e0a736b06a34637576b2f215be0) Thanks [@grzehub-bot](https://github.com/grzehub-bot)! - Component naming: a test whose root element is a provider, a fragment, `Suspense`, a host element or a component defined in the test file is documented under the first project component it renders.

  - **How the name is found** (`@describe-me/react`, both entry points). A root the plugin registered keeps its name. Otherwise `render` and `rerender` look for the first registered component among the root's `children` and other element props (never `fallback`), then in the tree React mounted under the root element, skipping `Suspense` fallbacks. With a `wrapper`, the wrapper's own components are never picked. When nothing is found, or React internals are missing, the root keeps its own name. The lookup is synchronous and bounded, and registered roots skip it.
  - **Props come from that component.** `ComponentInfo.props` and the render frame's `meta.props` hold the props the named component received, not the root element's. Props coverage and the render frame label follow, for example `<Badge tone="danger" />` instead of `<ThemeProvider />`. Tests that showed `ThemeProvider`, another provider or `Anonymous` move to the component they render.
  - **`rerender` names the component too.** A test that starts with `render(<></>)` and rerenders a component is documented under that component.
  - **`recorder.setComponent()` can replace a weak name** (`@describe-me/core`, also exported by `@describe-me/vitest`). It replaces `Anonymous` with a named component, and a component without `file` with one that has a `file`. Otherwise the first call in a test still wins. For a `wrapper` that ignores `children`, call `recorder.setComponent({ name, props })` after `render`.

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

### Patch Changes

- Updated dependencies [[`26d38dc`](https://github.com/grzehub/describe-me/commit/26d38dc3561436e5bf4b4c27b48de2be81eb1bae)]:
  - @describe-me/core@0.5.0-next.1

## 0.5.0-next.0

### Minor Changes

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
