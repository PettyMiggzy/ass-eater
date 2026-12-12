'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import type { LocationTree } from '@/lib/locations'

const sel = 'w-full rounded-xl border border-white/10 bg-card px-3 py-3 text-ink outline-none focus:border-violet disabled:opacity-40'

export default function CityPicker({ tree }: { tree: LocationTree }) {
  const router = useRouter()
  const [country, setCountry] = useState(tree.length === 1 ? tree[0].slug : '')
  const [region, setRegion] = useState('')
  const [city, setCity] = useState('')

  const regions = tree.find((c) => c.slug === country)?.regions ?? []
  const cities = regions.find((r) => r.slug === region)?.cities ?? []

  return (
    <form className="grid gap-3 sm:grid-cols-4" onSubmit={(e) => { e.preventDefault(); if (city) router.push(`/${country}/${region}/${city}`) }}>
      <select aria-label="Country" className={sel} value={country} onChange={(e) => { setCountry(e.target.value); setRegion(''); setCity('') }}>
        <option value="">Country</option>
        {tree.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
      </select>
      <select aria-label="State" className={sel} value={region} disabled={!country} onChange={(e) => { setRegion(e.target.value); setCity('') }}>
        <option value="">State / region</option>
        {regions.map((r) => <option key={r.slug} value={r.slug}>{r.name}</option>)}
      </select>
      <select aria-label="City" className={sel} value={city} disabled={!region} onChange={(e) => setCity(e.target.value)}>
        <option value="">City</option>
        {cities.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
      </select>
      <button disabled={!city} className="rounded-xl bg-violet px-4 py-3 font-semibold text-white disabled:opacity-40">Browse</button>
    </form>
  )
}
