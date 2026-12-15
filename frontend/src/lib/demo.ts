/** The shared account on the public demo (DemoReset.java); public on purpose. */
export const DEMO_LOGIN = { email: 'demo@tabs.test', password: 'strum-along' }

/** "in 5 hours", "in 40 minutes", "soon": how long until the demo songs are reset. */
export function resetsIn(nextResetAt: string, now = Date.now()): string {
  const minutes = Math.round((Date.parse(nextResetAt) - now) / 60_000)
  if (minutes < 5) return 'soon'
  return minutes < 90 ? `in ${minutes} minutes` : `in ${Math.round(minutes / 60)} hours`
}
