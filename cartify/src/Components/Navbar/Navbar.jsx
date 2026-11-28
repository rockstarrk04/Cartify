import { useLocation } from 'react-router-dom'
import AdminNavbar from './AdminNavbar'
import UserNavbar from './UserNavbar'

const Navbar = () => {
  const locationObj = useLocation()
  const path = locationObj.pathname

  if (path === '/adminportal' || path.startsWith('/adminportal/')) {
    return <AdminNavbar />
  }

  if (path === '/usersportal' || path.startsWith('/usersportal/')) {
    return <UserNavbar />
  }

  return null
}

export default Navbar