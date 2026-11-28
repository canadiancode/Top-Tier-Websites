// Top Tier Websites brand geometry. Shared by the React components and scripts/make-brand.mjs,
// so the logo, favicon, OG image and the on-page wordmark are drawn from the same cells.

export const COLORS = {
  paper: '#F3EEE4',
  fog: '#E4DED1',
  green: '#0B4F3A',
  greenDeep: '#073626',
  orange: '#FF5B1A',
  black: '#10110E',
}

// The mark: three tiers stepping up, the top tier in orange. 6 × 6 cells.
// g = green, o = orange
export const MARK = ['....oo', '....oo', '..gggg', '..gggg', 'gggggg', 'gggggg']

// A stepped-corner pixel alphabet: every letter loses one cell at its top-left and bottom-right,
// the same step the mark makes. 6 wide × 7 tall.
const GLYPHS = {
  T: ['######', '######', '..##..', '..##..', '..##..', '..##..', '..##..'],
  O: ['.#####', '######', '##..##', '##..##', '##..##', '######', '#####.'],
  P: ['.#####', '######', '##..##', '######', '#####.', '##....', '##....'],
  I: ['.#####', '######', '..##..', '..##..', '..##..', '######', '#####.'],
  E: ['.#####', '######', '##....', '#####.', '##....', '######', '#####.'],
  R: ['.#####', '######', '##..##', '#####.', '####..', '##.##.', '##..##'],
}

/** Lay out a word as a cell matrix. Returns { cols, rows, cells: [{x, y, letter, i}] }. */
export function layoutWord(text, { gap = 1, space = 3 } = {}) {
  const cells = []
  let x = 0
  let letterIndex = 0
  for (const ch of text) {
    if (ch === ' ') {
      x += space - gap
      continue
    }
    const g = GLYPHS[ch]
    if (!g) throw new Error(`No pixel glyph for "${ch}"`)
    g.forEach((row, y) =>
      [...row].forEach((c, cx) => {
        if (c === '#') cells.push({ x: x + cx, y, letter: letterIndex })
      }),
    )
    x += 6 + gap
    letterIndex++
  }
  return { cols: x - gap, rows: 7, cells }
}

/** The mark as cells: [{x, y, tone}] */
export function markCells() {
  const out = []
  MARK.forEach((row, y) =>
    [...row].forEach((c, x) => {
      if (c !== '.') out.push({ x, y, tone: c === 'o' ? 'orange' : 'green' })
    }),
  )
  return out
}

/** Deterministic pseudo-random in [0, 1) for a given seed, so prerendered HTML matches hydration. */
export function rand(seed) {
  const s = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return s - Math.floor(s)
}
