import type { Metadata } from 'next'
import { Playfair_Display, Inter, Noto_Sans_Ethiopic } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-serif'
});
const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-sans'
});
const notoSansEthiopic = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  weight: ["400", "500", "600", "700"],
  variable: '--font-amharic'
});

export const metadata: Metadata = {
  title: 'Jebena | Premium Ethiopian Coffee',
  description: 'Discover the art of Ethiopian coffee at Jebena. Authentic coffee experience with traditional brewing methods.',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${notoSansEthiopic.variable}`}>
      <body className="font-sans antialiased scroll-smooth">
        {children}
      </body>
    </html>
  )
}
