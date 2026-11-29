import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify'
import { AuthProvider } from './context/AuthContext'
import './assets/style/design-system.css'

const savedTheme = window.localStorage.getItem('cartify-theme')
document.documentElement.dataset.theme = savedTheme === 'dark' ? 'dark' : 'light'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <ToastContainer autoClose={1500}/>
        <App/>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
