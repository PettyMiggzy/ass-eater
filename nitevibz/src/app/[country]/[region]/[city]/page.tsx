import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import ListingCard from '@/components/ListingCard'
import RememberCity from '@/components/RememberCity'
import { getCityFeed } from '@/lib/feed'
import { getCityByPath } from '@/lib/locations'

export const dynamic = 'force-dynamic'

type Params = Promise<{ country: string; region: string; city: string }>
type Search = Promise<{ page?: string }>

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { country, region, city } = await params
  const c = await getCityByPath(country, region, city)
  return { title: c ? `${c.name}, ${c.region.code}` : 'Not found' }
}

export default async function CityFeedPage({ params, searchParams }: { params: Params; searchParams: Search }) {
  const { country, region, city } = await params
  const c = await getCityByPath(country, region, city)
  if (!c) notFound()

  const raw = Number((await searchParams).page)
  const page = Number.isInteger(raw) && raw > 0 ? Math.min(raw, 1000) : 1
  const { listings, total, pageCount } = await getCityFeed(c.id, page)
  const base = `/${country}/${region}/${city}`

  return (
    <div className="space-y-6">
      <RememberCity path={base} name={c.name} />
      <header className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold">{c.name}, {c.region.code}</h1>
          <p className="text-sm text-ink/50">{total} active {total === 1 ? 'listing' : 'listings'}</p>
        </div>
        <Link href="/" className="text-sm text-violet hover:underline">Change city</Link>
      </header>

      {listings.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/10 p-10 text-center text-ink/50">
          {total > 0 ? 'No more listings.' : `No listings in ${c.name} yet. Check back soon.`}
        </div>
      ) : (
        <div className="space-y-3">{listings.map((l) => <ListingCard key={l.id} listing={l} />)}</div>
      )}

      {pageCount > 1 && (
        <nav className="flex items-center justify-between text-sm">
          {page > 1 ? <Link className="text-violet" href={`${base}?page=${page - 1}`}>← Newer</Link> : <span />}
          <span className="text-ink/40">Page {page} of {pageCount}</span>
          {page < pageCount ? <Link className="text-violet" href={`${base}?page=${page + 1}`}>Older →</Link> : <span />}
        </nav>
      )}
    </div>
  )
}
