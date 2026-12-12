export function timeAgo(date: Date, now = new Date()) {
  const s = Math.max(0, Math.floor((now.getTime() - date.getTime()) / 1000))
  if (s < 60) return 'just now'
  const m = Math.floor(s / 60)
  if (m < 60) return `${m}m ago`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h ago`
  return `${Math.floor(h / 24)}d ago`
}

/** Remembered-city cookie: validated on read, since cookies are user input. */
export const CITY_COOKIE = 'nv_city'
export type RememberedCity = { path: string; name: string }
export function parseCityCookie(raw: string | undefined): RememberedCity | null {
  if (!raw) return null
  try {
    const v = JSON.parse(decodeURIComponent(raw))
    if (typeof v?.path === 'string' && typeof v?.name === 'string' &&
        /^\/[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+$/.test(v.path) && v.name.length <= 80) return v
  } catch {}
  return null
}

/** Lives here, not in AgeGate.tsx: a constant imported from a 'use client' file
 *  reaches server code as a client reference, not the string. */
export const AGE_COOKIE = 'nv_age_ok'
