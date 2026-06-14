import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import { ThemeProvider } from './components/ThemeProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Phani  Araja | UI/UX Designer',
  description: 'Professional UI/UX Designer Portfolio. Specializing in user research, wireframing, prototyping, and design systems. View my projects and experience.',
  keywords: ['UI/UX Designer', 'Product Designer', 'Web Design', 'Mobile Design', 'Figma', 'Portfolio'],
  authors: [{ name: 'Phani Araja' }],
  creator: 'Phani Araja',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://phaniuiux.com',
    title: 'Phani Araja | UI/UX Designer',
    description: 'Professional UI/UX Designer Portfolio showcasing projects and experience.',
    siteName: 'Phani Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Phani Araja | UI/UX Designer',
    description: 'Professional UI/UX Designer Portfolio',
  },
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
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#0ea5e9" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className={`${inter.className} bg-background text-foreground transition-colors duration-300`}>
        <ThemeProvider>
          <Navigation />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
