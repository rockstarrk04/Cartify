import { useMemo, useState } from 'react'
import { api } from '../config/api'
import { hashPassword } from '../utils/password'
import { AuthContext } from './auth-state-context'
const SESSION_KEY = 'cartify-session'

const readSession = () => {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY)) || null
  } catch {
    localStorage.removeItem(SESSION_KEY)
    return null
  }
}

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(readSession)

  const loginAdmin = async (email, password) => {
    const configuredEmail =
      import.meta.env.VITE_ADMIN_EMAIL || 'admin@gmail.com'
    const configuredHash =
      import.meta.env.VITE_ADMIN_PASSWORD_HASH ||
      '7676aaafb027c825bd9abab78b234070e702752f625b752e55e55b48e607e358'
    const passwordHash = await hashPassword(password)

    if (email.trim().toLowerCase() !== configuredEmail.toLowerCase()) {
      return { ok: false, message: 'Email is invalid' }
    }

    if (passwordHash !== configuredHash) {
      return { ok: false, message: 'Password is invalid' }
    }

    const nextSession = { role: 'admin', id: 'admin', email }
    localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession))
    setSession(nextSession)
    return { ok: true }
  }

  const loginUser = async (email, password) => {
    const response = await api.get('/users')
    const passwordHash = await hashPassword(password)
    const user = response.data.find(
      (item) =>
        item.email?.trim().toLowerCase() === email.trim().toLowerCase() &&
        item.passwordHash === passwordHash
    )

    if (!user) {
      return { ok: false, message: 'Email or password is invalid' }
    }

    const nextSession = {
      role: 'user',
      id: String(user.id),
      email: user.email,
      name: [user.firstName, user.lastName].filter(Boolean).join(' '),
    }
    localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession))
    setSession(nextSession)
    return { ok: true }
  }

  const logout = () => {
    localStorage.removeItem(SESSION_KEY)
    setSession(null)
  }

  const value = useMemo(
    () => ({ session, loginAdmin, loginUser, logout }),
    [session]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

