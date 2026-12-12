import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

// Real places only; no fake users, listings or activity are seeded.
const LOCATIONS: Record<string, { code: string; name: string; regions: Record<string, { code: string; name: string; cities: string[] }> }> = {
  'united-states': {
    code: 'US',
    name: 'United States',
    regions: {
      texas: { code: 'TX', name: 'Texas', cities: ['Austin', 'Dallas', 'Houston', 'San Antonio'] },
      california: { code: 'CA', name: 'California', cities: ['Los Angeles', 'San Diego', 'San Francisco', 'Sacramento'] },
      florida: { code: 'FL', name: 'Florida', cities: ['Miami', 'Orlando', 'Tampa', 'Jacksonville'] },
      'new-york': { code: 'NY', name: 'New York', cities: ['New York City', 'Buffalo', 'Albany'] },
      georgia: { code: 'GA', name: 'Georgia', cities: ['Atlanta', 'Savannah'] },
      illinois: { code: 'IL', name: 'Illinois', cities: ['Chicago', 'Springfield'] },
      nevada: { code: 'NV', name: 'Nevada', cities: ['Las Vegas', 'Reno'] },
      arizona: { code: 'AZ', name: 'Arizona', cities: ['Phoenix', 'Tucson'] },
    },
  },
}

// $1 = 10 credits. Bonus tiers: $25 -> 260, $50 -> 550.
const PACKAGES = [
  { name: 'Starter', priceUsdCents: 1000, credits: 100, sortOrder: 1 },
  { name: 'Plus', priceUsdCents: 2500, credits: 260, sortOrder: 2 },
  { name: 'Max', priceUsdCents: 5000, credits: 550, sortOrder: 3 },
]

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

async function main() {
  await prisma.platformSetting.upsert({
    where: { id: 'default' },
    update: {},
    create: { id: 'default', defaultPlatformFeePercent: 20 },
  })

  for (const [countrySlug, c] of Object.entries(LOCATIONS)) {
    const country = await prisma.country.upsert({
      where: { slug: countrySlug },
      update: { name: c.name },
      create: { slug: countrySlug, code: c.code, name: c.name },
    })
    for (const [regionSlug, r] of Object.entries(c.regions)) {
      const region = await prisma.region.upsert({
        where: { countryId_slug: { countryId: country.id, slug: regionSlug } },
        update: { name: r.name },
        create: { countryId: country.id, slug: regionSlug, code: r.code, name: r.name },
      })
      for (const cityName of r.cities) {
        const slug = slugify(cityName)
        await prisma.city.upsert({
          where: { regionId_slug: { regionId: region.id, slug } },
          update: { name: cityName },
          create: { regionId: region.id, slug, name: cityName },
        })
      }
    }
  }

  // Packages have no natural unique key, so match on name.
  for (const p of PACKAGES) {
    const existing = await prisma.creditPackage.findFirst({ where: { name: p.name } })
    if (existing) await prisma.creditPackage.update({ where: { id: existing.id }, data: p })
    else await prisma.creditPackage.create({ data: p })
  }

  // Optional admin, only when both env vars are set. Never commit credentials.
  const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase()
  const password = process.env.SEED_ADMIN_PASSWORD
  if (email && password) {
    await prisma.user.upsert({
      where: { email },
      update: { role: 'ADMIN' },
      create: {
        email,
        passwordHash: await bcrypt.hash(password, 12),
        displayName: 'Admin',
        role: 'ADMIN',
        isVerified18Plus: true,
      },
    })
    console.log(`Admin ensured: ${email}`)
  }

  const [cities, packages] = await Promise.all([prisma.city.count(), prisma.creditPackage.count()])
  console.log(`Seed complete: ${cities} cities, ${packages} credit packages, platform fee 20%.`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
