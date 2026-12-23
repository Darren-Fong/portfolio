import type { Metadata } from 'next'
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { LanguageProvider } from '@/context/LanguageContext'
import { ThemeProvider } from '@/context/ThemeContext'
import { AdminProvider } from '@/context/AdminContext'
import { Analytics } from '@vercel/analytics/next'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Darren Fong — Student Developer',
  description:
    'Darren Fong — Student Developer, Conrad Innovator, IEIG Geneva Bronze Medalist, HKUST I.ELITE Scholar, and HKU Academy for the Talented Member from Hong Kong.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-white dark:bg-[#0a0a0c] text-[#111113] dark:text-[#f5f5f7] transition-colors duration-200">
        <ThemeProvider>
          <LanguageProvider>
            <AdminProvider>
              <Navbar />
              <main id="main-content" className="min-h-screen">
                {children}
                <Analytics />
              </main>
              <Footer />
            </AdminProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
