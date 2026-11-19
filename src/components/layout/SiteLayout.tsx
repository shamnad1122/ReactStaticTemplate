import { Outlet } from 'react-router-dom'
import { BackToTop, WhatsAppButton } from '@/components/common/WhatsAppButton.tsx'
import { ScrollToTop } from '@/components/common/ScrollToTop.tsx'
import { SiteFooter } from '@/components/layout/SiteFooter.tsx'
import { SiteHeader } from '@/components/layout/SiteHeader.tsx'

export function SiteLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <ScrollToTop />
      <SiteHeader />
      <main id="content" className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
      <WhatsAppButton />
      <BackToTop />
    </div>
  )
}
