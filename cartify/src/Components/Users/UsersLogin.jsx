
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '../../context/useAuth'
import { api } from '../../config/api'

const UsersLogin = () => {
  let navigate = useNavigate()
  const { loginUser } = useAuth()
  const [submitting, setSubmitting] = useState(false)

  const [usersStatus, setUsersStatus] = useState('loading')

  useEffect(() => {
    let active = true

    api.get('/users')
      .then(() => {
        if (active) {
          setUsersStatus('success')
        }
      })
      .catch(error => {
        if (active) {
          toast.error(`Failed to Fetch: ${error.message}`)
          setUsersStatus('error')
        }
      })

    return () => {
      active = false
    }
  }, [])

  // Collect input values
  let [formdata, setFormdata] = useState({
    email: "",
    password: ""
  })

  let handleInput = (e) => {
    setFormdata({
      ...formdata,
      [e.target.name]: e.target.value
    })
  }

  let handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      const result = await loginUser(formdata.email, formdata.password)
      if (!result.ok) {
        toast.error(result.message)
        setFormdata({ email: '', password: '' })
        return
      }

      toast.success("Login Successful!")
      navigate('/usersportal')
    } catch {
      toast.error('Unable to sign in. Please try again.')
    } finally {
      setSubmitting(false)
      setFormdata({ email: '', password: '' })
    }
  }

  return (
    <>
      <form
        autoComplete="off"
        onSubmit={handleSubmit}
      >
        <input
          onChange={handleInput}
          name="email"
          type="email"
          value={formdata.email}
          placeholder="User Email Address"
          autoComplete="off"
          required
        />

        <input
          onChange={handleInput}
          type="password"
          name="password"
          value={formdata.password}
          placeholder="Enter Password"
          autoComplete="off"
          required
        />

        {usersStatus === 'error' && (
          <p role="alert">Unable to load users. Please try again later.</p>
        )}
        <button type="submit" disabled={usersStatus !== 'success' || submitting}>
          {submitting
            ? 'Signing in...'
            : usersStatus === 'loading'
              ? 'Loading users...'
              : 'User Login'}
        </button>
      </form>
    </>
  )
}

export default UsersLogin
