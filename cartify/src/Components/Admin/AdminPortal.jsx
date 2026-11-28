import { Route, Routes } from 'react-router-dom';
import Home from '../../Pages/Home';
import Products from '../../Pages/Products';
import ViewMore from '../../Pages/ViewMore';
import AddProduct from './AddProduct';
import Users from './Users';
import AddUsers from './AddUsers';
import PageNotFound from '../PageNotFound';

const AdminPortal = () => {
  return (
    <Routes>
      <Route element={<Home portalBase="/adminportal" />} path='/'/>
      <Route element={<Products isAdmin />} path='/products'/>
      <Route element={<ViewMore isAdmin />} path='/viewmore/:id'/>
      <Route element={<AddProduct/>} path='/addproduct'/>
      <Route element={<Users/>} path='/users'/>
      <Route element={<AddUsers/>} path='/addusers'/>
      <Route element={<PageNotFound/>} path='*'/>
    </Routes>
  )
}

export default AdminPortal