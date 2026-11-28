import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import AdminLogin from './Admin/AdminLogin';
import UsersLogin from './Users/UsersLogin';
import '../assets/style/LandingPage.css'

const LandingPage = () => {
  useEffect(() => {
    document.title = 'Cartify'
  }, [])

  let [bool,setBool] = useState(true)
  let handlebool = () =>{
    setBool(!bool)
  }

  return (
     <>
       <div className='landingPage'> 
        <div className="container">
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