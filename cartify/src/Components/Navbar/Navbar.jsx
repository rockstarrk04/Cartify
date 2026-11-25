import React from 'react'
import { NavLink } from 'react-router-dom';
import cartifyLogo from '../../assets/Images/Cartify_ Smart Shopping in Motion.png'
import '../../assets/style/Navbar.css'

const Navbar = () => {
  return (
    <>
      <div className='navbar'>
        <NavLink className="logo" to="/adminportal/" aria-label="Cartify home">
          <img src={cartifyLogo} alt="Cartify - Shop Smart. Live Better." />
        </NavLink>
        <div className="links">
            <ul>
                <li><NavLink to="/adminportal/">Home</NavLink></li>
                <li><NavLink to="/adminportal/products">Products</NavLink></li>
                <li><NavLink to="/adminportal/users">Users</NavLink></li>
                <li><NavLink to="/">Logout</NavLink></li>
            </ul>
        </div>

      </div>
    </>
  )
}

export default Navbar