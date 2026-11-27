import React from 'react'
import { NavLink } from 'react-router-dom'
import cartifyLogo from '../../assets/Images/Cartify_ Smart Shopping in Motion.png'
import '../../assets/style/Navbar.css'

const UserNavbar = () => {
  return (
    <div className='navbar'>
      <NavLink className="logo" to="/usersportal/" aria-label="Cartify user home">
        <img src={cartifyLogo} alt="Cartify - Shop Smart. Live Better." />
      </NavLink>
      <div className="links">
        <ul>
          <li><NavLink to="/usersportal/">Home</NavLink></li>
          <li><NavLink to="/usersportal/products">Products</NavLink></li>
          <li><NavLink to="/usersportal/cart">Cart</NavLink></li>
          <li><NavLink to="/">Logout</NavLink></li>
        </ul>
      </div>
    </div>
  )
}

export default UserNavbar
