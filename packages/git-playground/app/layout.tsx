import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Git Playground - simple-git Interactive Tool',
  description: 'Interactive developer playground for testing simple-git library operations',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
