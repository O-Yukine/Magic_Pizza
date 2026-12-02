import { Navigate, Route, Routes } from 'react-router-dom'
import GuestRoute from './components/GuestRoute'
import ProtectedRoute from './components/ProtectedRoute'
import { useAuth } from './context/AuthContext'
import GalleryPage from './pages/GalleryPage'
import LoginPage from './pages/LoginPage'
import OrderPage from './pages/OrderPage'
import OrderResultPage from './pages/OrderResultPage'
import RegisterPage from './pages/RegisterPage'

function RootRedirect() {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return null
  }

  return <Navigate to={user ? '/order' : '/login'} replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />

      <Route element={<GuestRoute />}>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="/order" element={<OrderPage />} />
        <Route path="/orders/:id" element={<OrderResultPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
