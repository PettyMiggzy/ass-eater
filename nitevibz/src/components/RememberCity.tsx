'use client'
import { useEffect } from 'react'
import { CITY_COOKIE } from '@/lib/format'

// Renders nothing; stores the visited city so the navbar pill can show it.
export default function RememberCity({ path, name }: { path: string; name: string }) {
  useEffect(() => {
    document.cookie = `${CITY_COOKIE}=${encodeURIComponent(JSON.stringify({ path, name }))}; path=/; max-age=${60 * 60 * 24 * 90}; samesite=lax`
  }, [path, name])
  return null
}
