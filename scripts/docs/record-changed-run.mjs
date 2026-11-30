import { spawnSync } from 'node:child_process'
import { existsSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { changesViewer } from './changes-viewer.mjs'
import { outputTail } from './output-tail.mjs'
import { repoRoot } from './repo-root.mjs'

/**
 * Records the run that the site's changes viewer shows, from nothing, so it
 * never keeps frames of an older state of the example. Returns a problem or
 * `null`.
 */
export function recordChangedRun() {
  const example = join(repoRoot, 'examples', changesViewer.example)
  const data = join(repoRoot, changesViewer.data)

  rmSync(data, { recursive: true, force: true })

  const result = spawnSync('pnpm', ['exec', 'vitest', 'run'], {
    cwd: example,
    env: { ...process.env, ...changesViewer.env },
    encoding: 'utf8',
  })

  if (result.status !== 0 || !existsSync(join(data, 'manifest.json'))) {
    return `recording examples/${changesViewer.example} with SHADCN_CHANGED=1 failed (exit ${result.status}):\n${outputTail(result)}`
  }

  return null
}
