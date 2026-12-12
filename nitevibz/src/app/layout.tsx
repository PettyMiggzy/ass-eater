import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import './globals.css'
import AgeGate from '@/components/AgeGate'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { getViewer } from '@/lib/viewer'
import { AGE_COOKIE, CITY_COOKIE, parseCityCookie } from '@/lib/format'

export const metadata: Metadata = {
  title: { default: 'NiteVibz', template: '%s | NiteVibz' },
  description: 'Local personals and paid chat. 18+ only.',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const jar = await cookies()
  const viewer = await getViewer()
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <Navbar viewer={viewer} city={parseCityCookie(jar.get(CITY_COOKIE)?.value)} />
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        <Footer />
        <AgeGate initiallyConfirmed={jar.get(AGE_COOKIE)?.value === '1'} />
      </body>
    </html>
  )
}
