import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function GuestRoute() {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-magic-primary-dark">
        よみこみちゅう…
      </div>
    )
  }

  if (user) {
    return <Navigate to="/order" replace />
  }

  return <Outlet />
}
