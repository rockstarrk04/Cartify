import React from 'react'
import AdminNavbar from '../Navbar/AdminNavbar';
import { Route, Routes } from 'react-router-dom';
import Home from '../../Pages/Home';
import Products from '../../Pages/Products';
import ViewMore from '../../Pages/ViewMore';
import AddProduct from './AddProduct';
import Users from './Users';
import AddUsers from './AddUsers';

const AdminPortal = () => {
  return (
    <>
     <AdminNavbar/>
    <Routes>
      <Route element={<Home portalBase="/adminportal" />} path='/'/>
      <Route element={<Products isAdmin />} path='/products'/>
      <Route element={<ViewMore isAdmin />} path='/viewmore/:id'/>
      <Route element={<AddProduct/>} path='/addproduct'/>
      <Route element={<Users/>} path='/users'/>
      <Route element={<AddUsers/>} path='/addusers'/>
    </Routes>
    </>
  )
}

export default AdminPortal