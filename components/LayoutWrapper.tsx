'use client'

import { usePathname } from 'next/navigation'
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppButton from './WhatsAppButton'
import { ThemeProvider } from './ThemeProvider'

export default function LayoutWrapper({
  children,
  whatsappNumber,
}: {
  children: React.ReactNode
  whatsappNumber?: string
}) {
  const pathname = usePathname()
  const isStudio = pathname?.startsWith('/studio')

  if (isStudio) {
    return <>{children}</>
  }

  return (
    <ThemeProvider>
      <Navbar />
      <main className="min-h-screen">
        {children}
      </main>
      <WhatsAppButton phoneNumber={whatsappNumber} />
      <Footer />
    </ThemeProvider>
  )
}
