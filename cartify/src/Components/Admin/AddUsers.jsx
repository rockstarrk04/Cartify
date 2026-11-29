import { useState } from 'react'
import '../../assets/style/AddUsers.css'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { api } from '../../config/api'
import { hashPassword } from '../../utils/password'
import { validateUser } from '../../utils/validation'
import ConfirmDialog from '../ConfirmDialog'

const AddUsers = () => {
  const navigate = useNavigate()
  const [errors, setErrors] = useState({})
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [formdata, setFormData] = useState({
    firstName: '',
    lastName: '',
    contactNumber: '',
    email: '',
    password: '',
    dateOfBirth: '',
    place: ''
  })
  const [confirmPassword, setConfirmPassword] = useState('')

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }))
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()

    const nextErrors = validateUser(formdata)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    if (formdata.password !== confirmPassword) {
      setErrors({ confirmPassword: 'Passwords do not match' })
      return
    }
    setConfirmOpen(true)
  }

  const addUser = async () => {
    setConfirmOpen(false)
    setSubmitting(true)
    try {
      const response = await api.get('/users')
      const duplicate = response.data.some(
        (user) => user.email?.trim().toLowerCase() === formdata.email.trim().toLowerCase()
      )
      if (duplicate) {
        setErrors({ email: 'A user with this email already exists.' })
        toast.error('A user with this email already exists.')
        return
      }

      const passwordHash = await hashPassword(formdata.password)
      const safeUser = { ...formdata }
      delete safeUser.password
      await api.post('/users', { ...safeUser, passwordHash })
      toast.success('User added successfully!')
      navigate('/adminportal/users')
    } catch {
      toast.error('Failed to add user. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="add-users">
      <div className="formbox">

        <div className="form-header">
          <h2>Add User Details</h2>
          <p>Enter the new user's information below</p>
        </div>

        <form onSubmit={handleSubmit}>

          <label htmlFor="first-name">
            Username

            <div className="name-fields">
              <input
                id="first-name"
                name="firstName"
                type="text"
                aria-label="First name"
                placeholder="First name"
                value={formdata.firstName}
                onChange={handleChange}
                required
              />

              <input
                id="last-name"
                name="lastName"
                type="text"
                aria-label="Last name"
                placeholder="Last name"
                value={formdata.lastName}
                onChange={handleChange}
                required
              />
            </div>
          </label>

          <label htmlFor="contact-number">
            Contact Number
            <input
              id="contact-number"
              name="contactNumber"
              type="tel"
              placeholder="Enter contact number"
              value={formdata.contactNumber}
              onChange={handleChange}
              required
            />
          </label>

          <label htmlFor="email-address">
            Email Address
            <input
              id="email-address"
              name="email"
              type="email"
              placeholder="Enter email address"
              value={formdata.email}
              onChange={handleChange}
              required
            />
          </label>

          <label htmlFor="password">
            Password
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter password"
              value={formdata.password}
              onChange={handleChange}
              required
              minLength={6}
            />
          </label>

          <label htmlFor="confirm-password">
            Confirm Password
            <input
              id="confirm-password"
              name="confirmPassword"
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={6}
            />
          </label>

          <label htmlFor="date-of-birth">
            Date of Birth
            <input
              id="date-of-birth"
              name="dateOfBirth"
              type="date"
              value={formdata.dateOfBirth}
              onChange={handleChange}
              required
            />
          </label>

          <label htmlFor="place">
            Place
            <input
              id="place"
              name="place"
              type="text"
              placeholder="Enter place"
              value={formdata.place}
              onChange={handleChange}
              required
            />
          </label>

          {errors.confirmPassword && <p role="alert">{errors.confirmPassword}</p>}
          {Object.values(errors).filter(Boolean).map((error) => (
            <p role="alert" key={error}>{error}</p>
          ))}
          <button type="submit" disabled={submitting}>
            {submitting ? 'Adding...' : 'Add User'}
          </button>

        </form>
      </div>
      <ConfirmDialog
        open={confirmOpen}
        title="Add this user?"
        description={`Create an account for ${formdata.firstName} ${formdata.lastName}?`}
        confirmLabel="Add user"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={addUser}
      />
    </div>
  )
}

export default AddUsers
