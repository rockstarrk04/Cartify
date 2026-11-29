import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '../../context/useAuth'

const AdminLogin = () => {
  const [formData, setFormdata] = useState({ email: '', password: '' })
  const [errorMsz, setErrorMsz] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()
  const { loginAdmin } = useAuth()

  const handleInput = (event) => {
    setFormdata((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setErrorMsz('')

    try {
      const result = await loginAdmin(formData.email, formData.password)
      if (!result.ok) {
        toast.error(result.message)
        setErrorMsz(result.message)
        return
      }

      toast.success('Login successful')
      setFormdata({ email: '', password: '' })
      navigate('/adminportal')
    } catch {
      toast.error('Unable to sign in. Please try again.')
      setErrorMsz('Unable to sign in. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }
  return (
    <>
        <form autoComplete="off" onSubmit={handleSubmit}>
            <input 
              type='email' 
              placeholder='Admin Email Address'
              onChange={handleInput}
              name="email"
              value={formData.email}
            ></input>

            <input 
              type='password' 
              placeholder='Enter Password'
              onChange={handleInput}
              name="password"
              value={formData.password}
            ></input>
            <h4>{errorMsz}</h4>

            
            <button type="submit" disabled={submitting}>
              {submitting ? 'Signing in...' : 'Admin Login'}
            </button>
        </form>
    </>
  )
}

export default AdminLogin