/**
 * The changes viewer of site/, examples/shadcn built against its
 * SHADCN_CHANGED=1 run with `describe-me build --base`, for check-site: the
 * report of `describe-me diff --out` for the same pair, and the checks of the
 * viewer's files.
 */
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { isDeepStrictEqual } from 'node:util'
import { changesViewer } from '../docs/changes-viewer.mjs'
import { machinePathsIn } from '../docs/machine-paths-in.mjs'
import { outputTail } from '../docs/output-tail.mjs'
import { repoRoot } from '../docs/repo-root.mjs'

const BIN = join(repoRoot, 'packages', 'viewer', 'bin', 'describe-me.js')
// Relative to the repository, as a reader would type them.
const PAIR = ['--base', changesViewer.base, '--data', changesViewer.data]
const META = '<meta name="describe-me-changes" content="__data/changes.json">'
const PROJECT_ID = /^[0-9a-f]{16}$/

function readJson(file) {
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : undefined
}

function describeMe(args) {
  return spawnSync(process.execPath, [BIN, ...args], { cwd: repoRoot, encoding: 'utf8' })
}

/** The files of the pair site, each a problem. */
function fileProblems(site, report) {
  const data = readJson(join(site, '__data', 'manifest.json'))
  const base = readJson(join(site, '__base', 'manifest.json'))
  const changes = readJson(join(site, '__data', 'changes.json'))
  const html = readFileSync(join(site, 'index.html'), 'utf8')
  const problems = []

  if (base === undefined) {
    problems.push('__base/manifest.json is missing')
  } else if (base.root !== data?.root || !PROJECT_ID.test(String(base.root))) {
    problems.push(`the roots are ${base.root} in __base and ${data?.root} in __data`)
  }

  const sameRuns =
    changes?.base?.generatedAt === report.base.generatedAt &&
    changes?.head?.generatedAt === report.head.generatedAt

  if (!sameRuns) {
    problems.push(
      `site/examples/${changesViewer.name}/ was built from other runs than examples/${changesViewer.example} holds now. Run pnpm site:build again`,
    )
  } else if (!isDeepStrictEqual(changes, report)) {
    problems.push('__data/changes.json differs from the changes.json of describe-me diff --out')
  }

  if (!html.includes(META)) {
    problems.push('index.html has no describe-me-changes meta')
  }

  problems.push(...machinePathsIn(site, { 'the checkout': repoRoot }).problems)

  return problems
}

/** No viewer of site/ built without `--base` has a base, a report or the meta. */
function noBaseProblems(siteDir, names) {
  const problems = []

  for (const name of names) {
    const viewer = join(siteDir, 'examples', name)
    const html = readFileSync(join(viewer, 'index.html'), 'utf8')

    if (existsSync(join(viewer, '__base'))) {
      problems.push(`site/examples/${name}/ has __base/`)
    }

    if (existsSync(join(viewer, '__data', 'changes.json'))) {
      problems.push(`site/examples/${name}/ has __data/changes.json`)
    }

    if (html.includes('describe-me-changes')) {
      problems.push(`site/examples/${name}/index.html has the describe-me-changes meta`)
    }
  }

  return problems
}

/**
 * Checks the files of the changes viewer that site:build put into `siteDir`,
 * and those of the viewers of `names`, which have no base. `temp` is a temp
 * directory the caller removes. `site` is absent when the viewer cannot be
 * checked. `report`, `manifest` and `baseManifest` are what it loads.
 */
export function preparePairSite(temp, siteDir, names) {
  const site = join(siteDir, 'examples', changesViewer.name)
  const diffOut = join(temp, 'diff')
  const problems = noBaseProblems(siteDir, names)
  const diffed = describeMe(['diff', ...PAIR, '--out', diffOut])
  const report = readJson(join(diffOut, 'changes.json'))

  if (diffed.status !== 0 || report === undefined) {
    return {
      problems: [
        ...problems,
        `diff --out exited ${diffed.status}. Run pnpm site:build first, which records the run of the changes viewer:\n${outputTail(diffed)}`,
      ],
    }
  }

  problems.push(...fileProblems(site, report))

  if (problems.length === 0) {
    console.log(
      `check-site: site/examples/${changesViewer.name}/ has __base/ named by the project id, the report of diff --out as __data/changes.json and the meta in index.html, and names no machine path. No other viewer of site/ has __base/, changes.json or the meta`,
    )
  }

  return {
    site,
    report,
    manifest: readJson(join(site, '__data', 'manifest.json')),
    baseManifest: readJson(join(site, '__base', 'manifest.json')),
    problems,
  }
}
