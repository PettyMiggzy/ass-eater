import { prisma } from './prisma'

export type LocationTree = {
  name: string
  slug: string
  regions: { name: string; slug: string; code: string; cities: { name: string; slug: string }[] }[]
}[]

/** Whole country -> region -> city tree. Small enough to ship to the picker. */
export async function getLocationTree(): Promise<LocationTree> {
  const countries = await prisma.country.findMany({
    orderBy: { name: 'asc' },
    include: {
      regions: {
        orderBy: { name: 'asc' },
        include: { cities: { orderBy: { name: 'asc' }, select: { name: true, slug: true } } },
      },
    },
  })
  return countries.map((c) => ({
    name: c.name,
    slug: c.slug,
    regions: c.regions.map((r) => ({ name: r.name, slug: r.slug, code: r.code, cities: r.cities })),
  }))
}

export async function getCityByPath(countrySlug: string, regionSlug: string, citySlug: string) {
  return prisma.city.findFirst({
    where: { slug: citySlug, region: { slug: regionSlug, country: { slug: countrySlug } } },
    include: { region: { include: { country: true } } },
  })
}
