import type { Metadata, Viewport } from 'next'
import { Baloo_2, Noto_Sans } from 'next/font/google'
import './globals.css'

const baloo = Baloo_2({
  subsets: ['latin', 'devanagari'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-baloo',
  display: 'swap',
})

const noto = Noto_Sans({
  subsets: ['latin', 'devanagari'],
  weight: ['400', '500'],
  variable: '--font-noto',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Jugaad – Aapka Sarkari Kaam, Aasaan',
  description:
    'Find government schemes you qualify for, complete sarkari tasks, generate legal documents, and know your rights.',
  keywords: ['government schemes', 'sarkari yojana', 'india', 'rights', 'legal documents'],
  icons: { icon: '/favicon.ico' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FF6B00',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="hi" className={`${baloo.variable} ${noto.variable}`}>
      <body className="font-baloo bg-stone-50 text-stone-900 antialiased">
        {children}
      </body>
    </html>
  )
}
