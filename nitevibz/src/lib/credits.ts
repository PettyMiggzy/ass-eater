// $1.00 USD/USDC = 10 credits, so one credit is exactly 10 cents.
export const CREDITS_PER_USD = 10
export const CENTS_PER_CREDIT = 100 / CREDITS_PER_USD // 10

export const creditsToCents = (credits: number) => credits * CENTS_PER_CREDIT

/**
 * Split a gross credit spend into platform fee and creator net.
 * Integer math only; the fee rounds to the nearest credit and the creator gets
 * the remainder, so fee + net === gross always holds.
 */
export function splitCredits(grossCredits: number, feePercent: number) {
  if (!Number.isInteger(grossCredits) || grossCredits < 0) throw new Error('bad_gross')
  if (!Number.isInteger(feePercent) || feePercent < 0 || feePercent > 100) throw new Error('bad_fee_percent')
  const platformFeeCredits = Math.round((grossCredits * feePercent) / 100)
  return { platformFeeCredits, creatorNetCredits: grossCredits - platformFeeCredits }
}
