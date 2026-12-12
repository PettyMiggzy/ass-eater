import Link from 'next/link'
import { timeAgo } from '@/lib/format'

type Props = {
  listing: {
    id: string; title: string; body: string; category: string
    isAvailableNow: boolean; lastBumpedAt: Date; imageUrl: string | null
    user: { id: string; displayName: string; role: string; isOnline: boolean; chatRateCredits: number }
  }
}

export default function ListingCard({ listing: l }: Props) {
  const live = l.isAvailableNow || l.user.isOnline
  return (
    <article className={`flex gap-4 rounded-2xl border bg-card p-4 ${live ? 'border-online/40' : 'border-white/10'}`}>
      {l.imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={l.imageUrl} alt="" className="h-28 w-28 shrink-0 rounded-xl object-cover" />
      )}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-violet/20 px-2 py-0.5 font-semibold text-violet">{l.category}</span>
          {l.isAvailableNow && <span className="rounded-full bg-online/15 px-2 py-0.5 font-semibold text-online">● Available Now</span>}
          {l.user.isOnline && !l.isAvailableNow && <span className="rounded-full bg-online/15 px-2 py-0.5 font-semibold text-online">● Online Now</span>}
          <span className="ml-auto text-ink/40">{timeAgo(l.lastBumpedAt)}</span>
        </div>
        <h3 className="mt-2 truncate text-lg font-semibold">{l.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-ink/60">{l.body}</p>
        <div className="mt-3 flex items-center gap-3">
          <span className="text-sm text-ink/50">{l.user.displayName}</span>
          {l.user.role === 'CREATOR' && (
            <Link href={`/chat/${l.user.id}`} className="ml-auto rounded-full bg-violet px-4 py-1.5 text-sm font-semibold text-white hover:opacity-90">
              Chat Now{l.user.chatRateCredits > 0 && <span className="ml-1 font-normal opacity-80">· {l.user.chatRateCredits} cr/msg</span>}
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
