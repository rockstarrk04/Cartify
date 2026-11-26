import { useState } from 'react'
import '../../assets/style/AddUsers.css'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const AddUsers = () => {
  const navigate = useNavigate()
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

    if (formdata.password !== confirmPassword) {
      toast.error('Passwords do not match')
      return
    }

    const bool = window.confirm("Do you want to add this User ?")
    if (bool) {
      try {
        await axios.post("http://localhost:4000/users/", formdata)

        toast.success('User added successfully!')
        navigate('/adminportal/users')
        
      } catch (error) {
        console.error("Error Adding User : ",error);
        toast.error("Failed to add user")
      }
    } 

    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      contactNumber: '',
      email: '',
      password: '',
      dateOfBirth: '',  
      place: ''
    })
    setConfirmPassword('')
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

          <button type="submit">Add User</button>

        </form>
      </div>
    </div>
  )
}

export default AddUsers
