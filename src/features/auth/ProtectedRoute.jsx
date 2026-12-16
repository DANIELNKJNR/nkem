import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from './useAuth'

export default function ProtectedRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()

  // Wait for the session check, so a logged-in user isn't bounced for a moment.
  if (loading) return <div className="min-h-[60vh]" aria-busy="true" />

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}