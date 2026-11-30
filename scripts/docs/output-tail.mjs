const LINES = 15

/** The last lines of what a finished command wrote, for a problem's text. */
export function outputTail(result) {
  const text = `${result.stdout ?? ''}${result.stderr ?? ''}`.trim()

  return text.split('\n').slice(-LINES).join('\n')
}
