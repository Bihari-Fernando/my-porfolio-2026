import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://itsbihari.vercel.app'),
  title: 'Bihari Fernando | Full Stack Software Engineer',
  description:
    'Portfolio of Bihari Fernando, a Full Stack Software Engineer working with Java, Spring Boot, React, and Node.js. Explore enterprise projects, experience, and technical skills.',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    type: 'website',
    url: 'https://itsbihari.vercel.app',
    siteName: 'Bihari Fernando Portfolio',
    title: 'Bihari Fernando | Full Stack Software Engineer',
    description:
      'Full Stack Software Engineer building enterprise applications, ERP workflows, and secure APIs.',
    images: [
      {
        url: '/profile.jpg',
        width: 640,
        height: 640,
        alt: 'Bihari Fernando',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bihari Fernando | Full Stack Software Engineer',
    description:
      'Full Stack Software Engineer building enterprise applications, ERP workflows, and secure APIs.',
    images: ['/profile.jpg'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
