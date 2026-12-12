import Link from 'next/link'
import type { Viewer } from '@/lib/viewer'
import type { RememberedCity } from '@/lib/format'

export default function Navbar({ viewer, city }: { viewer: Viewer | null; city: RememberedCity | null }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-obsidian/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center gap-2 px-4 py-3">
        <Link href="/" className="text-xl font-bold">Nite<span className="text-violet">Vibz</span></Link>

        <Link href={city?.path ?? '/'}
          className="ml-2 rounded-full border border-white/10 bg-card px-3 py-1 text-sm text-ink/80 hover:border-violet">
          📍 {city?.name ?? 'Choose city'}
        </Link>

        <div className="ml-auto flex items-center gap-2 text-sm">
          {viewer ? (
            <>
              <span className="rounded-full bg-card px-3 py-1 font-medium" title="Your credits">
                {viewer.creditBalance.toLocaleString()} cr
              </span>
              <Link href="/credits" className="rounded-full bg-violet px-3 py-1 font-semibold text-white">+ Buy Credits</Link>
              <Link href="/inbox" className="px-2 text-ink/70 hover:text-ink">Inbox</Link>
              <Link href="/dashboard" className="px-2 text-ink/70 hover:text-ink">Dashboard</Link>
            </>
          ) : (
            <>
              <Link href="/login" className="px-2 text-ink/70 hover:text-ink">Log in</Link>
              <Link href="/signup" className="rounded-full bg-violet px-3 py-1 font-semibold text-white">Sign up</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
