import { Route, Routes } from 'react-router-dom'
import Home from '../../Pages/Home'
import Products from '../../Pages/Products'
import ViewMore from '../../Pages/ViewMore'
import About from '../../Pages/About'
import Carts from '../../Pages/Carts'
import PageNotFound from '../PageNotFound'

const UsersPortal = () => {
  return (
    <Routes>
      <Route element={<Home portalBase="/usersportal" />} path='/'/>
      <Route element={<Products/>} path='/products'/>
      <Route element={<ViewMore/>} path='/viewmore/:id'/>
      <Route element={<Carts/>} path='/carts'/>
      <Route element={<About/>} path='/about'/>
      <Route element={<PageNotFound/>} path='*'/>
    </Routes>
  )
}

export default UsersPortal
