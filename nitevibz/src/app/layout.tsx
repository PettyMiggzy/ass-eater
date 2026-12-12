import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'NiteVibz',
  description: 'Local personals and paid chat. 18+ only.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  )
}
