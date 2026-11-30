/**
 * The viewer of the site that shows changes against a base, under
 * `examples/<name>/`: examples/shadcn as its SHADCN_CHANGED=1 run records it,
 * against its default run. `env` records that run, and its Live build needs
 * it too, or Live would show the components of the default run.
 */
export const changesViewer = {
  name: 'shadcn-changes',
  example: 'shadcn',
  base: 'examples/shadcn/.describe-me',
  data: 'examples/shadcn/node_modules/.describe-me-changed',
  env: { SHADCN_CHANGED: '1' },
}
