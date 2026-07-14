import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/layout'
import { AuthProvider } from '@/features/auth/AuthProvider'
import { RequireAuth } from '@/features/auth/RequireAuth'
import { AboutPage } from '@/pages/about'
import {
  AdminLayout,
  AdminLoginPage,
  AdminNovedadFormPage,
  AdminNovedadesPage,
} from '@/pages/admin'
import { CategoryPage } from '@/pages/category'
import { HomePage } from '@/pages/home'
import { ROUTES } from '@/constants/site'

export function AppRouter() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="servicios/:slug" element={<CategoryPage />} />
            <Route path={ROUTES.about.replace(/^\//, '')} element={<AboutPage />} />
          </Route>

          <Route path="/admin/login" element={<AdminLoginPage />} />

          <Route path="/admin" element={<RequireAuth />}>
            <Route element={<AdminLayout />}>
              <Route index element={<AdminNovedadesPage />} />
              <Route path="nueva" element={<AdminNovedadFormPage />} />
              <Route path="editar/:id" element={<AdminNovedadFormPage />} />
            </Route>
          </Route>

          <Route path="*" element={<Layout />}>
            <Route path="*" element={<HomePage />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
