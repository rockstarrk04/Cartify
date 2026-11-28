import "./assets/style/App.css"
import { Route, Routes } from 'react-router-dom';
import LandingPage from './Components/LandingPage'
import PageNotFound from './Components/PageNotFound';
import ForgetPassword from './Pages/ForgetPassword';
import AdminPortal from './Components/Admin/AdminPortal';
import UsersPortal from './Components/Users/UsersPortal';
import Navbar from './Components/Navbar/Navbar';
const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route element={<LandingPage/>}path='/' />
        <Route element={<AdminPortal/>} path='/adminportal/*'/>
        <Route element={<UsersPortal/>} path='/usersportal/*'/>
        
        <Route element={<ForgetPassword/>} path='/forget'></Route>
        <Route element={<PageNotFound/>}path='/*' />
      </Routes>
    </>
  )
}

export default App