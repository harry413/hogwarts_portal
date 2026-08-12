import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter, Geist } from 'next/font/google'
import './globals.css'
import { AppProvider } from '@/lib/context'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import MagicalCursor from '@/components/ui/MagicalCursor'
import ScrollProgress from '@/components/ui/ScrollProgress'
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Hogwarts Portal | The Wizarding World Awaits',
  description: 'Step into the magical world of Hogwarts. Explore characters, spells, take quizzes, and duel in this immersive Harry Potter experience.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={cn(cormorant.variable, inter.variable, "font-sans", geist.variable)}>
      <body className="bg-midnight text-moonlight font-body antialiased overflow-x-hidden">
        <AppProvider>
          <MagicalCursor />
          <ScrollProgress />
          <Navbar />
          {children}
          <Footer />
        </AppProvider>
      </body>
    </html>
  )
}