import Link from 'next/link'
import CityPicker from '@/components/CityPicker'
import { getLocationTree } from '@/lib/locations'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const tree = await getLocationTree()
  return (
    <div className="space-y-10">
      <section className="text-center">
        <h1 className="text-4xl font-bold sm:text-5xl">Find your <span className="text-violet">vibe</span> tonight</h1>
        <p className="mt-3 text-ink/60">Local personals and paid chat with verified creators. Pick your city.</p>
      </section>

      <section className="rounded-2xl border border-white/10 bg-card p-5">
        <CityPicker tree={tree} />
      </section>

      {/* Plain links too: crawlable, and a fallback with no JavaScript. */}
      {tree.map((country) => (
        <section key={country.slug} className="space-y-6">
          {country.regions.map((r) => (
            <div key={r.slug}>
              <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-ink/40">{r.name}</h2>
              <ul className="flex flex-wrap gap-2">
                {r.cities.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/${country.slug}/${r.slug}/${c.slug}`} className="block rounded-full border border-white/10 bg-card px-4 py-1.5 text-sm hover:border-violet">
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </div>
  )
}
