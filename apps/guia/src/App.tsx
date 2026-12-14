import { HashRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { PublicShell } from '@/components/PublicShell'
import { HubPage } from '@/pages/HubPage'
import { SectionPage } from '@/pages/SectionPage'
import { WelcomePage } from '@/pages/WelcomePage'
import { AdminLayout } from '@/pages/admin/AdminLayout'
import { ConfigPage } from '@/pages/admin/ConfigPage'
import { FaqAdminPage } from '@/pages/admin/FaqAdminPage'
import { ItemFormPage } from '@/pages/admin/ItemFormPage'
import { LoginPage } from '@/pages/admin/LoginPage'
import { SectionAdminPage } from '@/pages/admin/SectionAdminPage'
import { ADMIN_KEY } from '@/lib/access'

function RequireAdmin() {
  if (!localStorage.getItem(ADMIN_KEY)) return <Navigate to="/admin/login" replace />
  return <AdminLayout />
}

function SectionRoute() {
  const { slug = '' } = useParams()
  return <SectionAdminPage key={slug} />
}

function ItemRoute() {
  const { id, slug } = useParams()
  return <ItemFormPage key={id ?? `nuevo-${slug ?? ''}`} />
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/admin/login" element={<LoginPage />} />
        <Route path="/admin" element={<RequireAdmin />}>
          <Route index element={<ConfigPage />} />
          <Route path="faq" element={<FaqAdminPage />} />
          <Route path="seccion/:slug" element={<SectionRoute />} />
          <Route path="seccion/:slug/nuevo" element={<ItemRoute />} />
          <Route path="item/:id" element={<ItemRoute />} />
        </Route>
        <Route element={<PublicShell />}>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/guia" element={<HubPage />} />
          <Route path="/seccion/:slug" element={<SectionPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  )
}
