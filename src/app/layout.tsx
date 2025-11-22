import type { Metadata } from 'next'
import './globals.css'
import { metadata as siteMetadata } from './metadata'

export const metadata: Metadata = siteMetadata

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  )
}
