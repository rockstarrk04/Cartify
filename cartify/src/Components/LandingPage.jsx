import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom';
import AdminLogin from './Admin/AdminLogin';
import UsersLogin from './Users/UsersLogin';
import cartifyLogo from '../assets/Images/Cartify_ Smart Shopping in Motion.png'
import '../assets/style/LandingPage.css'

const LandingPage = () => {
  document.title = 'Cartify'

  let [bool,setBool] = useState(true)
  let handlebool = () =>{
    setBool(!bool)
  }

  return (
     <>
       <div className='landingPage'> 
        <div className="container">
          <NavLink className="landing-logo" to="/" aria-label="Cartify home">
            <img src={cartifyLogo} alt="Cartify - Shop Smart. Live Better." />
          </NavLink>
          <div className="btnbox">
            <button 
            onClick={handlebool}
            className={bool ? 'left': 'right'}
            >
              {bool ? 'Admin':'User'}
            </button>

          </div>

          <div className="formbox">
            <h1>{bool ? 'Admin Login': 'User Login'}</h1>
            <div>
              {bool ? <AdminLogin/>:<UsersLogin/>}
            </div>
          </div>

          <div className="forgetten-password">
            <Link to="/forget">Forgot Password?</Link>
          </div>
          
        </div>
         

       </div>
     </>
  )
}

export default LandingPage