import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

const ProtectedRoute = ({ role }) => {
  const { session } = useAuth()
  const location = useLocation()

  if (!session) {
    return <Navigate to="/" replace state={{ from: location.pathname }} />
  }

  if (role && session.role !== role) {
    return (
      <Navigate
        to={session.role === 'admin' ? '/adminportal' : '/usersportal'}
        replace
      />
    )
  }

  return <Outlet />
}

export default ProtectedRoute
