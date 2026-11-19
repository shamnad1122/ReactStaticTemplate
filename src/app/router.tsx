import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SiteLayout } from '@/components/layout/SiteLayout.tsx'
import { AboutPage } from '@/features/about/AboutPage.tsx'
import { ContactPage } from '@/features/contact/ContactPage.tsx'
import { FacilitiesPage } from '@/features/facilities/FacilitiesPage.tsx'
import { HomePage } from '@/features/home/HomePage.tsx'
import { NotFoundPage } from '@/features/not-found/NotFoundPage.tsx'
import { ProductsPage } from '@/features/products/ProductsPage.tsx'

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="facilities" element={<FacilitiesPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
