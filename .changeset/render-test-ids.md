---
'@describe-me/vitest': patch
---

In browser mode, a test added or removed in a file no longer changes the snapshots of the tests after it. `render()` of vitest-browser-react gives the page's body and its container a test id such as `data-testid="__vitest_3__"` when they have none, and numbers them through a test file. That number was part of the stored DOM, so every later render in the file got a new snapshot file when the order changed, and two tests of a file that rendered the same thing did not share one. The reporter now leaves such an id out, under whatever attribute `browser.locators.testIdAttribute` names. A test id of your own stays. Snapshot hashes of browser-mode frames change once. A filtered run keeps the snapshots an earlier version wrote for the tests it skips, so run the whole suite once after upgrading.
