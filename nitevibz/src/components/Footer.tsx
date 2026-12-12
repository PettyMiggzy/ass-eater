import Link from 'next/link'

const LINKS = [
  ['/terms', 'Terms of Service'],
  ['/privacy', 'Privacy Policy'],
  ['/2257', '18 U.S.C. § 2257 Compliance'],
  ['/report', 'Report Abuse'],
] as const

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 py-8 text-center text-sm text-ink/50">
      <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-x-6 gap-y-2 px-4">
        {LINKS.map(([href, label]) => (
          <Link key={href} href={href} className="hover:text-ink">{label}</Link>
        ))}
      </div>
      <p className="mt-4">18+ only. © {new Date().getFullYear()} NiteVibz</p>
    </footer>
  )
}
