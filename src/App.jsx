import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
// React Router est ajouté car les supports du cours ne proposent pas de gestionnaire de routes à l'exception de celui de Nextjs
// Il permet de respecter les 6 pages exigées ainsi que les URL admin protégées et est utilisé par des entreprises connues.
import Header from './components/layout/Header.jsx'
import HomePage from './pages/HomePage.jsx'
import ConferencePage from './pages/ConferencePage.jsx'
import AuthPage from './pages/AuthPage.jsx'
import AdminConferencesPage from './pages/AdminConferencesPage.jsx'
import AdminUsersPage from './pages/AdminUsersPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import ProtectedAdminRoute from './components/auth/ProtectedAdminRoute.jsx'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/conference/:id" element={<ConferencePage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route
              path="/admin/conferences"
              element={
                <ProtectedAdminRoute>
                  <AdminConferencesPage />
                </ProtectedAdminRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <ProtectedAdminRoute>
                  <AdminUsersPage />
                </ProtectedAdminRoute>
              }
            />
            <Route path="/404" element={<NotFoundPage />} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
