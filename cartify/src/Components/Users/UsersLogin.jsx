
import axios from 'axios'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const UsersLogin = () => {
  let navigate = useNavigate()

  const [userdata, setUserData] = useState([])
  const [usersStatus, setUsersStatus] = useState('loading')

  useEffect(() => {
    let active = true

    axios.get('http://localhost:4000/users')
      .then(response => {
        if (active) {
          setUserData(response.data)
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

  // Collect all email and password
  let allUserEmail = userdata.map(elem => elem.email)
  let allUserPassword = userdata.map(elem => elem.password)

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

  let handleSubmit = (e) => {
    e.preventDefault()

    let { email, password } = formdata

    // Check email and password indexes
    let emailIndex = allUserEmail.indexOf(email)
    let passwordIndex = allUserPassword.indexOf(password)

    // Check whether both belong to the same user
    let user = userdata.find(
      elem => elem.email === email && elem.password === password
    )

    if (user) {
      toast.success("Login Successful!")

      // Navigate to dashboard
      navigate('/usersportal')

    } else if (emailIndex === -1) {
      toast.error("Email Not Found!")

    } else if (passwordIndex === -1) {
      toast.error("Incorrect Password!")

    } else {
      toast.error("Email and Password Do Not Match!")
    }

    // Clear form
    setFormdata({
      email: "",
      password: ""
    })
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
        <button type="submit" disabled={usersStatus !== 'success'}>
          {usersStatus === 'loading' ? 'Loading users...' : 'User Login'}
        </button>
      </form>
    </>
  )
}

export default UsersLogin
