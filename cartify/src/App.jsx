import "./assets/style/App.css"
import { Route, Routes } from 'react-router-dom';
import LandingPage from './Components/LandingPage'
import PageNotFound from './Components/PageNotFound';
import ForgetPassword from './Pages/ForgetPassword';
import AdminPortal from './Components/Admin/AdminPortal';
import UsersPortal from './Components/Users/UsersPortal';
import Navbar from './Components/Navbar/Navbar';
import ProtectedRoute from './Components/ProtectedRoute';
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import ThemeToggle from './Components/ThemeToggle'
const App = () => {
  const location = useLocation()
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || 'light'
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    window.localStorage.setItem('cartify-theme', theme)
    const themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) themeColor.content = theme === 'dark' ? '#141a18' : '#f7f8f6'
  }, [theme])

  useEffect(() => {
    const titleMap = [
      ['/', 'Cartify | Smart Shopping'],
      ['/adminportal', 'Admin Dashboard | Cartify'],
      ['/usersportal', 'Shop | Cartify'],
      ['/forget', 'Reset Password | Cartify'],
    ]
    const match = titleMap.find(([path]) =>
      path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)
    )
    document.title = match?.[1] || 'Page Not Found | Cartify'

    const description =
      'Cartify is a modern shopping experience for discovering everyday products.'
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }
    meta.content = description
  }, [location.pathname])
  return (
    <>
      <ThemeToggle
        theme={theme}
        onToggle={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
      />
      <Navbar />
      <Routes>
        <Route element={<LandingPage/>}path='/' />
        <Route element={<ProtectedRoute role="admin" />}>
          <Route element={<AdminPortal />} path='/adminportal/*' />
        </Route>
        <Route element={<ProtectedRoute role="user" />}>
          <Route element={<UsersPortal />} path='/usersportal/*' />
        </Route>
        <Route element={<ForgetPassword/>} path='/forget'></Route>
        <Route element={<PageNotFound/>}path='/*' />
      </Routes>
    </>
  )
}

export default App