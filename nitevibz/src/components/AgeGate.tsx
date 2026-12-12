'use client'
import { useState } from 'react'
import { AGE_COOKIE } from '@/lib/format'



// First-visit 18+ modal. This is self-attestation only: it is a notice, not
// verification. Creators are KYC'd separately (User.isVerified18Plus).
export default function AgeGate({ initiallyConfirmed }: { initiallyConfirmed: boolean }) {
  const [confirmed, setConfirmed] = useState(initiallyConfirmed)
  if (confirmed) return null

  function enter() {
    document.cookie = `${AGE_COOKIE}=1; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`
    setConfirmed(true)
  }

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="age-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/95 p-4 backdrop-blur-md">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-card p-8 text-center">
        <p className="text-3xl font-bold">Nite<span className="text-violet">Vibz</span></p>
        <h2 id="age-title" className="mt-6 text-xl font-semibold">Adults only (18+)</h2>
        <p className="mt-3 text-sm text-ink/60">
          This site contains adult content and personals. By entering you confirm you are at least 18
          years old, and that viewing adult material is legal where you are.
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <button onClick={enter} className="rounded-xl bg-violet px-4 py-3 font-semibold text-white hover:opacity-90">
            I am 18 or older, enter
          </button>
          <a href="https://www.google.com" className="rounded-xl border border-white/10 px-4 py-3 text-ink/70 hover:bg-white/5">
            I am under 18, leave
          </a>
        </div>
      </div>
    </div>
  )
}
