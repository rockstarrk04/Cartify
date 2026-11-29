import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import cartifyLogo from '../../assets/Images/Cartify_ Smart Shopping in Motion.png'
import '../../assets/style/Navbar.css'
import { useAuth } from '../../context/useAuth'

const AdminNavbar = () => {
  const [open, setOpen] = useState(false)
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    setOpen(false)
    navigate('/')
  }

  return (
    <div className='navbar'>
      <NavLink className="logo" to="/adminportal/" aria-label="Cartify admin home">
        <img src={cartifyLogo} alt="Cartify - Shop Smart. Live Better." />
      </NavLink>
      <button
        className="mobile-menu-button"
        type="button"
        aria-expanded={open}
        aria-controls="admin-navigation"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setOpen((current) => !current)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav className={`links ${open ? 'is-open' : ''}`} id="admin-navigation">
        <ul>
          <li><NavLink onClick={() => setOpen(false)} to="/adminportal/">Home</NavLink></li>
          <li><NavLink onClick={() => setOpen(false)} to="/adminportal/products">Products</NavLink></li>
          <li><NavLink onClick={() => setOpen(false)} to="/adminportal/users">Users</NavLink></li>
          <li><button type="button" className="nav-logout" onClick={handleLogout}>Logout</button></li>
        </ul>
      </nav>
    </div>
  )
}

export default AdminNavbar

