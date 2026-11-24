import React from 'react'
import Navbar from '../Navbar/Navbar';
import { Route, Routes } from 'react-router-dom';
import Home from '../../Pages/Home';
import Products from '../../Pages/Products';
import ViewMore from '../../Pages/ViewMore';
import AddProduct from './AddProduct';

const AdminPortal = () => {
  return (
    <>
     <Navbar/>
    <Routes>
      <Route element={<Home/>} path='/'/>
      <Route element={<Products/>} path='/products'/>
      <Route element={<ViewMore/>} path='/viewmore/:id'/>
      <Route element={<AddProduct/>} path='/addproduct'/>
    </Routes>
    </>
  )
}

export default AdminPortal