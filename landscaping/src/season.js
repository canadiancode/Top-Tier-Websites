// The page follows the real calendar: whichever season it is in the Lower Mainland
// is highlighted in the hero strip and opens first in "The landscape year".
// __BUILD_MONTH__ is injected by vite.config.js so the prerendered HTML and the first
// client render agree; the client then re-checks the visitor's own date after hydration.
import { useEffect, useState } from 'react'

/* global __BUILD_MONTH__ */
const BUILD_MONTH = typeof __BUILD_MONTH__ === 'number' ? __BUILD_MONTH__ : 2

// Meteorological seasons: Mar–May, Jun–Aug, Sep–Nov, Dec–Feb.
export function seasonForMonth(m) {
  if (m >= 2 && m <= 4) return 'spring'
  if (m >= 5 && m <= 7) return 'summer'
  if (m >= 8 && m <= 10) return 'fall'
  return 'winter'
}

/** Fraction of the year elapsed (0–1), used to place the "today" marker on the season ring. */
export function yearFraction(date) {
  const start = new Date(date.getFullYear(), 0, 1)
  const next = new Date(date.getFullYear() + 1, 0, 1)
  return (date - start) / (next - start)
}

export function useCurrentSeason() {
  const [state, setState] = useState({
    season: seasonForMonth(BUILD_MONTH),
    fraction: (BUILD_MONTH + 0.5) / 12,
    live: false,
  })
  useEffect(() => {
    const now = new Date()
    setState({ season: seasonForMonth(now.getMonth()), fraction: yearFraction(now), live: true })
  }, [])
  return state
}
