import { prisma } from './prisma'
import { signedMediaUrl } from './media'

export const FEED_PAGE_SIZE = 20

/**
 * The public city feed: approved, unexpired listings, newest bump first.
 * `id` is the tiebreaker so pages never repeat or skip rows with equal bump times.
 */
export async function getCityFeed(cityId: string, page: number) {
  const now = new Date()
  const where = { cityId, moderationStatus: 'APPROVED' as const, expiresAt: { gt: now } }

  const [total, rows] = await Promise.all([
    prisma.listing.count({ where }),
    prisma.listing.findMany({
      where,
      orderBy: [{ lastBumpedAt: 'desc' }, { id: 'desc' }],
      skip: (page - 1) * FEED_PAGE_SIZE,
      take: FEED_PAGE_SIZE,
      select: {
        id: true,
        title: true,
        body: true,
        category: true,
        isAvailableNow: true,
        lastBumpedAt: true,
        user: { select: { id: true, displayName: true, role: true, isOnline: true, chatRateCredits: true } },
        media: { orderBy: { position: 'asc' }, take: 1, select: { mediaKey: true } },
      },
    }),
  ])

  const listings = await Promise.all(
    rows.map(async ({ media, ...l }) => ({
      ...l,
      imageUrl: media[0] ? await signedMediaUrl(media[0].mediaKey) : null,
    })),
  )
  return { total, listings, pageCount: Math.max(1, Math.ceil(total / FEED_PAGE_SIZE)) }
}
