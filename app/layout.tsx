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
  openGraph: {
    title: 'Muhammad Khalid — Life Insurance & Financial Protection Portfolio',
    description:
      'Over 20 years of professional service at EFU Life Assurance Ltd., focused on life insurance, family protection, and long-term financial planning.',
    images: [{ url: '/images/muhammad-khalid.png', alt: 'Muhammad Khalid' }],
    type: 'website',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      name: 'Muhammad Khalid',
      jobTitle: 'Life Insurance & Financial Protection Advisor',
      worksFor: {
        '@type': 'Organization',
        name: 'EFU Life Assurance Ltd.',
        url: 'https://www.efulife.com/',
      },
      telephone: '+923153697933',
    },
    {
      '@type': 'LocalBusiness',
      name: 'Muhammad Khalid — Life Insurance & Financial Protection',
      telephone: '+923153697933',
      areaServed: 'Pakistan',
    },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang='en'
      className={`${inter.variable} ${figtree.variable} ${ibmPlexMono.variable} ${playfairDisplay.variable} scroll-smooth antialiased`}
    >
      <body className='min-h-full bg-[#FFFFFF] text-[#142D30] font-sans selection:bg-[#007D89] selection:text-[#FFFFFF]'>
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
