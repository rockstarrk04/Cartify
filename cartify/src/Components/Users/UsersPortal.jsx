import React from 'react'
import { Route, Routes } from 'react-router-dom'
import UserNavbar from '../Navbar/UserNavbar'
import Home from '../../Pages/Home'
import Products from '../../Pages/Products'
import ViewMore from '../../Pages/ViewMore'

const UsersPortal = () => {
  return (
    <div>
      <UserNavbar/>
      <Routes>
        <Route element={<Home portalBase="/usersportal" />} path='/'/>
        <Route element={<Products/>} path='/products'/>
        <Route element={<ViewMore/>} path='/viewmore/:id'/>
      </Routes>
    </div>
  )
}

export default UsersPortal
