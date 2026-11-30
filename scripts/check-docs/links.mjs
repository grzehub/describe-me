import { changesViewer } from '../docs/changes-viewer.mjs'

const URL_SCHEME = /^[a-z][a-z0-9+.-]*:/i
const ASSETS = ['docs.css', 'favicon.svg']
const VIEWER_LINK = /^examples\/([^/]+)\/(?:index\.html)?$/
const BARE_VIEWER_LINK = /^examples\/([^/]+)$/
const URL_REFERENCE = /url\(\s*#([^)\s]+)\s*\)/g
const ID_LISTS = ['aria-labelledby', 'aria-describedby']
const DEEP_LINK_PARAMS = ['test', 'suite', 'frame', 'w', 'h', 'bg', 'live', 'foundations']
// What the viewer reads besides, when it is built with `--base`.
const BASE_PARAMS = ['changed', 'before']
const BACKGROUNDS = ['light', 'dark', 'transparent']
const MAX_SIZE = 10_000
// A copy of MIN_FRAME_HEIGHT in packages/viewer/src/min-frame-height.ts.
const MIN_HEIGHT = 120
// A copy of the ids of FOUNDATION_SECTIONS in packages/viewer/src/foundation-sections.ts.
const FOUNDATION_SECTIONS = [
  'colors',
  'typography',
  'spacing',
  'radius',
  'shadows',
  'breakpoints',
  'motion',
  'other',
]

// Foundations takes the place of the test view and shows only the stage
// background, so any other parameter would promise what the link does not open.
const WITH_FOUNDATIONS = ['foundations', 'bg']

/**
 * Every relative link and image points at a page, docs.css, favicon.svg or one
 * of the example viewers, and every fragment at an id of its target. SVG
 * references (`url(#…)`, `aria-labelledby`, `aria-describedby`) stay on their
 * page. A deep link into an example names a test, frame and suite of its
 * manifest and a viewport size the viewer accepts. `bg` takes only `light`,
 * `dark` or `transparent`, because the link leaves out `auto`. `live` takes
 * `0` or `1` and needs a test. It never goes with `frame`, which alone opens
 * that frame and which `live=1` would hide. `foundations` names a section of
 * the Foundations view, needs tokens in the example's manifest, because the
 * viewer drops it without them, and goes only with `bg`. The changes viewer
 * shows the tests of its example, so its links are checked against that
 * manifest. Only its links take `changed=1` and `before=1`. `before` needs a
 * test and never goes with `live=1`, which has no Before side.
 */
export default function links(context) {
  const targets = targetsOf(context)
  const problems = []
  const missingManifests = new Set()

  for (const [file, html] of context.html) {
    const page = { file, ids: targets.get(file).ids, missingManifests }

    for (const tag of context.helpers.startTags(html)) {
      for (const name of ['href', 'src']) {
        if (tag.attributes[name] !== undefined) {
          const value = context.helpers.decodeEntities(tag.attributes[name])
          problems.push(...checkLink(page, value, targets, context))
        }
      }

      problems.push(...localReferences(page, tag))
    }
  }

  return problems
}

/** The ids of every page. */
function targetsOf(context) {
  const targets = new Map()

  for (const [file, html] of context.html) {
    targets.set(file, { ids: new Set(context.helpers.idsIn(html)) })
  }

  return targets
}

function isViewer(context, name) {
  return name === changesViewer.name || Object.hasOwn(context.manifests, name)
}

function checkLink(page, value, targets, context) {
  if (URL_SCHEME.test(value) || value.startsWith('/')) {
    return []
  }

  const hashAt = value.indexOf('#')
  const path = hashAt < 0 ? value : value.slice(0, hashAt)
  const fragment = hashAt < 0 ? null : value.slice(hashAt + 1)
  const viewer = path.match(VIEWER_LINK)

  if (viewer && isViewer(context, viewer[1])) {
    return fragment ? checkDeepLink(page, value, viewer[1], fragment, context) : []
  }

  const bareViewer = path.match(BARE_VIEWER_LINK)

  if (bareViewer && isViewer(context, bareViewer[1])) {
    return [
      `${page.file}: ${value}: link to the viewer with a trailing slash, ${path}/, so its relative URLs resolve`,
    ]
  }

  if (ASSETS.includes(path)) {
    return []
  }

  const target = path === '' ? page.file : path

  if (!targets.has(target)) {
    return [
      `${page.file}: ${value} points at nothing in docs/ (a page, docs.css, favicon.svg or examples/<name>/)`,
    ]
  }

  if (fragment === null) {
    return []
  }

  if (fragment === '') {
    return [`${page.file}: ${value} has an empty fragment`]
  }

  const id = safeDecode(fragment)

  if (targets.get(target).ids.has(id)) {
    return []
  }

  return [`${page.file}: ${value}: ${target} has no id "${id}"`]
}

/** `url(#…)` and the id lists of ARIA attributes, which only point within the page. */
function localReferences(page, tag) {
  const problems = []

  for (const value of Object.values(tag.attributes)) {
    for (const match of value.matchAll(URL_REFERENCE)) {
      if (!page.ids.has(match[1])) {
        problems.push(
          `${page.file}: <${tag.name}> refers to url(#${match[1]}), but no element has that id`,
        )
      }
    }
  }

  for (const name of ID_LISTS) {
    const ids = (tag.attributes[name] ?? '').split(/\s+/).filter(Boolean)

    for (const id of ids) {
      if (!page.ids.has(id)) {
        problems.push(
          `${page.file}: <${tag.name} ${name}="${tag.attributes[name]}">: no element has the id "${id}"`,
        )
      }
    }
  }

  return problems
}

function checkDeepLink(page, value, viewer, fragment, context) {
  const withBase = viewer === changesViewer.name
  const example = withBase ? changesViewer.example : viewer
  const manifest = context.manifests[example]

  if (manifest === null) {
    const key = `${page.file} ${example}`

    if (page.missingManifests.has(key)) {
      return []
    }

    page.missingManifests.add(key)

    return [
      `${page.file}: links into examples/${viewer}/, but examples/${example}/.describe-me/manifest.json is missing. Run pnpm --filter ${example} test first`,
    ]
  }

  const params = new URLSearchParams(fragment)
  const problems = []
  const where = `${page.file}: ${value}`

  const known = withBase ? [...DEEP_LINK_PARAMS, ...BASE_PARAMS] : DEEP_LINK_PARAMS

  for (const key of new Set(params.keys())) {
    if (!known.includes(key)) {
      problems.push(
        BASE_PARAMS.includes(key)
          ? `${where}: only examples/${changesViewer.name}/ is built with a base, so "${key}" drops out of this link`
          : `${where}: the viewer reads only ${known.join(', ')}, not "${key}"`,
      )
    } else if (params.getAll(key).length > 1) {
      problems.push(`${where}: "${key}" appears more than once`)
    }
  }

  const tests = context.helpers.shownTests(manifest)

  problems.push(
    ...checkTest(where, example, params, tests),
    ...checkSuite(where, example, params, tests),
    ...checkSize(where, params, 'w', 1),
    ...checkSize(where, params, 'h', MIN_HEIGHT),
    ...checkBackground(where, params),
    ...checkLive(where, params),
    ...checkBase(where, params),
    ...checkFoundations(where, example, params, manifest),
  )

  return problems
}

function checkTest(where, example, params, tests) {
  const id = params.get('test')
  const frame = params.get('frame')

  if (id === null) {
    return frame === null ? [] : [`${where}: frame needs a test`]
  }

  const test = tests.find((candidate) => candidate.id === id)

  if (!test) {
    return [
      `${where}: examples/${example} has no test with the id ${id} that the viewer shows. pnpm docs:link ${example} "<full test name>" prints a link`,
    ]
  }

  if (frame === null) {
    return []
  }

  const index = /^\d+$/.test(frame) ? Number(frame) : -1

  if (index < 0 || index >= test.frames.length) {
    return [
      `${where}: frame must be a whole number from 0 to ${test.frames.length - 1}, "${test.fullName}" has ${test.frames.length} frames`,
    ]
  }

  return []
}

function checkSuite(where, example, params, tests) {
  const key = params.get('suite')

  if (key === null) {
    return []
  }

  const cut = key.indexOf('::')
  const moduleId = cut < 0 ? key : key.slice(0, cut)
  const tail = cut < 0 ? '' : key.slice(cut + 2)
  const inModule = tests.filter((test) => test.moduleId === moduleId)

  if (inModule.length === 0) {
    return [`${where}: examples/${example} has no module ${moduleId} with tests the viewer shows`]
  }

  const path = tail ? tail.split(' > ') : []
  const found = inModule.some((test) => path.every((name, index) => test.path[index] === name))

  if (!found) {
    return [`${where}: ${moduleId} has no suite "${tail}"`]
  }

  return []
}

function checkSize(where, params, key, minimum) {
  const text = params.get(key)

  if (text === null) {
    return []
  }

  const size = /^\d+$/.test(text) ? Number(text) : -1

  if (size < minimum || size > MAX_SIZE) {
    return [`${where}: ${key} must be a whole number from ${minimum} to ${MAX_SIZE}`]
  }

  return []
}

function checkBackground(where, params) {
  const background = params.get('bg')

  if (background === null || BACKGROUNDS.includes(background)) {
    return []
  }

  return [
    `${where}: bg must be ${BACKGROUNDS.join(', ')}, not "${background}". Leave bg out for auto`,
  ]
}

function checkLive(where, params) {
  const live = params.get('live')

  if (live === null) {
    return []
  }

  if (live !== '0' && live !== '1') {
    return [`${where}: live must be 0 or 1, not "${live}"`]
  }

  if (params.get('test') === null) {
    return [`${where}: live needs a test`]
  }

  return params.has('frame')
    ? [`${where}: live goes without frame. frame alone opens that frame, and live=1 would hide it`]
    : []
}

function checkBase(where, params) {
  const problems = []

  for (const key of BASE_PARAMS) {
    const value = params.get(key)

    if (value !== null && value !== '1') {
      problems.push(`${where}: ${key} must be 1, not "${value}". Leave ${key} out otherwise`)
    }
  }

  if (params.has('before') && params.get('test') === null) {
    problems.push(`${where}: before needs a test`)
  }

  if (params.has('before') && params.get('live') === '1') {
    problems.push(`${where}: before goes without live=1. Live has no Before side`)
  }

  return problems
}

function checkFoundations(where, example, params, manifest) {
  const section = params.get('foundations')

  if (section === null) {
    return []
  }

  const problems = []

  if (!FOUNDATION_SECTIONS.includes(section)) {
    problems.push(
      `${where}: foundations must be ${FOUNDATION_SECTIONS.join(', ')}, not "${section}"`,
    )
  }

  // The rule of hasFoundations() in packages/viewer/src/has-foundations.ts.
  const summary = manifest.foundations

  if (!(summary?.tokens > 0 || summary?.systems?.includes('mui'))) {
    problems.push(
      `${where}: examples/${example} has neither foundation tokens nor Material UI in its manifest, so the viewer drops foundations (packages/viewer/src/has-foundations.ts)`,
    )
  }

  for (const key of new Set(params.keys())) {
    if (!WITH_FOUNDATIONS.includes(key)) {
      problems.push(`${where}: foundations goes only with bg, not with "${key}"`)
    }
  }

  return problems
}

function safeDecode(text) {
  try {
    return decodeURIComponent(text)
  } catch {
    return text
  }
}
