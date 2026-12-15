import type { Metadata } from 'next'
import { Figtree, IBM_Plex_Mono, Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['900'],
  variable: '--font-inter',
  display: 'swap',
})

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-figtree',
  display: 'swap',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
})

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Muhammad Khalid — Life Insurance & Financial Protection Portfolio',
  description:
    'Personal professional portfolio of Muhammad Khalid — over 20 years of professional service at EFU Life Assurance Ltd., focused on life insurance and financial protection.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang='en'
      className={`${inter.variable} ${figtree.variable} ${ibmPlexMono.variable} ${playfairDisplay.variable} scroll-smooth antialiased`}
    >
      <body className='min-h-full bg-[#F6F4F0] text-[#171412] font-sans selection:bg-[#FF4829] selection:text-[#F6F4F0]'>
        {children}
      </body>
    </html>
  )
}
