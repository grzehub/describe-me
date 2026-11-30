/**
 * Builds the docs site into site/: the pages of docs/ with docs.css,
 * favicon.svg and og.png, and the static viewer of each example under
 * site/examples/<name>/, built with `--live` so it shows Live. One more viewer,
 * site/examples/shadcn-changes/, shows examples/shadcn against a base: the
 * script records that example's SHADCN_CHANGED=1 run and builds it with
 * `--base` on the default run. Needs `pnpm build` and every example's tests.
 * `--no-vendor-fonts` goes to `describe-me build`, which then downloads no web
 * fonts.
 *
 * Usage: `node scripts/build-site.mjs [--no-vendor-fonts]`
 */
import { spawnSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, rmSync } from 'node:fs'
import { join, relative } from 'node:path'
import { parseArgs } from 'node:util'
import { changesViewer } from './docs/changes-viewer.mjs'
import { exampleNames } from './docs/example-names.mjs'
import { pages } from './docs/pages.mjs'
import { recordChangedRun } from './docs/record-changed-run.mjs'
import { repoRoot } from './docs/repo-root.mjs'

const ASSETS = ['docs.css', 'favicon.svg', 'og.png']
const SITE = join(repoRoot, 'site')
const CLI = join(repoRoot, 'packages', 'viewer', 'bin', 'describe-me.js')
const CLI_BUILD = join(repoRoot, 'packages', 'viewer', 'dist-cli', 'main.js')

const { values } = parseArgs({
  options: { 'vendor-fonts': { type: 'boolean', default: true } },
  allowNegative: true,
})

function stop(message) {
  console.error(`site:build: ${message}`)
  process.exit(1)
}

if (!existsSync(CLI_BUILD)) {
  stop('the describe-me CLI is not built. Run pnpm build first')
}

for (const name of exampleNames) {
  const manifest = join(repoRoot, 'examples', name, '.describe-me', 'manifest.json')

  if (!existsSync(manifest)) {
    stop(`${relative(repoRoot, manifest)} is missing. Run pnpm --filter ${name} test first`)
  }
}

rmSync(SITE, { recursive: true, force: true })
mkdirSync(SITE, { recursive: true })

for (const file of [...pages.map((page) => page.file), ...ASSETS]) {
  copyFileSync(join(repoRoot, 'docs', file), join(SITE, file))
}

/** Builds one viewer of the site with Live. `data` holds the flags that name its run. */
function buildViewer(name, data, env = {}) {
  const args = [CLI, 'build', ...data, '--out', join('site', 'examples', name), '--live']

  if (!values['vendor-fonts']) {
    args.push('--no-vendor-fonts')
  }

  console.log(`site:build: examples/${name}`)

  const result = spawnSync(process.execPath, args, {
    cwd: repoRoot,
    stdio: 'inherit',
    env: { ...process.env, ...env },
  })

  if (result.status !== 0) {
    stop(`describe-me build failed for examples/${name}`)
  }
}

for (const name of exampleNames) {
  buildViewer(name, ['--data', join('examples', name, '.describe-me')])
}

console.log(`site:build: recording examples/${changesViewer.example} with SHADCN_CHANGED=1`)

const unrecorded = recordChangedRun()

if (unrecorded !== null) {
  stop(unrecorded)
}

buildViewer(
  changesViewer.name,
  ['--base', changesViewer.base, '--data', changesViewer.data],
  changesViewer.env,
)

console.log(
  `site:build: ${pages.length} pages, ${exampleNames.length} viewers and the changes viewer in site/. Serve them with pnpm site:serve`,
)
