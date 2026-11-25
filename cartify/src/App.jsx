import React from 'react'
import "./assets/style/App.css"
import { Route, Routes } from 'react-router-dom';
import LandingPage from './Components/LandingPage'
import PageNotFound from './Components/PageNotFound';
import ForgetPassword from './Pages/ForgetPassword';
import AdminPortal from './Components/Admin/AdminPortal';
const App = () => {
  return (
    <>
      <Routes>
        <Route element={<LandingPage/>}path='/' />
        <Route element={<AdminPortal/>} path='/adminportal/*'/>
        <Route element={<ForgetPassword/>} path='/forget'></Route>
        <Route element={<PageNotFound/>}path='/*' />
      </Routes>
    </>
  )
}

export default App