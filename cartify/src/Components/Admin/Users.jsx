import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../../assets/style/Users.css'
import DeleteIcon from '@mui/icons-material/Delete';
import { toast } from 'react-toastify';
import ConfirmDialog from '../ConfirmDialog'
import { api } from '../../config/api'

const Users = () => {
  const navigate = useNavigate()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [pendingDelete, setPendingDelete] = useState(null)

  useEffect(() => {
    let active = true

    api.get('/users')
      .then(res => {
        if (active) setUsers(res.data)
      })
      .catch(error => {
        if (active) {
          console.error('Failed to load users:', error)
          setLoadError('Failed to load users. Please try again.')
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const getAge = (dob) => {
    if (!dob) return '-'

    const birth = new Date(dob)
    if (isNaN(birth.getTime())) return '-'

    const today = new Date()
    let age = today.getFullYear() - birth.getFullYear()

    if (
      today.getMonth() < birth.getMonth() ||
      (today.getMonth() === birth.getMonth() &&
        today.getDate() < birth.getDate())
    ) {
      age--
    }

    return age
  }

  const formatDate = (dob) => {
    if (!dob) return '-'

    const date = new Date(dob)
    if (isNaN(date.getTime())) return dob

    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }
  
  const handleDelete = async () => {
    if (!pendingDelete) return
    const { id: userId, firstName } = pendingDelete
    try {
      await api.delete(`/users/${userId}`)
      setUsers(currentUsers => currentUsers.filter(user => user.id !== userId))
      toast.success(`${firstName}'s data is Deleted`)
      setPendingDelete(null)
    } catch (error) {
      console.error(`Failed to delete ${firstName}'s data:`, error)
      toast.error(`Failed to delete ${firstName}'s data. Please try again.`)
    }
  }

  return (
    <>
    <div className="users">
      <div className="users-container">

        <div className="head">
          <div>
            <h1>User Management</h1>
            <p>Manage and view all registered users</p>
          </div>
          <button
            className="add-user-button"
            onClick={() => navigate('/adminportal/addusers')}
          >
            <span>+</span> Add User
          </button>
        </div>

        <div className="user-stats">
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div>
              <h3>Total Users</h3>
              <h2>{users.length}</h2>
            </div>
          </div>
        </div>

        <div className="display-users">
          <div className="table-heading">
            <h2>Registered Users</h2>
            <span>{users.length} Users</span>
          </div>

          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>SI.NO</th>
                  <th>Username</th>
                  <th>Contact</th>
                  <th>Email</th>
                  <th>Password</th>
                  <th>Place</th>
                  <th>Date of Birth</th>
                  <th>Age</th>
                  <th>Delete</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="9" className="table-message">
                      Loading users...
                    </td>
                  </tr>
                ) : loadError ? (
                  <tr>
                    <td colSpan="9" className="table-message" role="alert">
                      {loadError}
                    </td>
                  </tr>
                ) : users.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="table-message">
                      <b>No users found</b>
                    </td>
                  </tr>
                ) : (
                  users.map((user, index) => (
                    <tr key={user.id}>
                      <td>
                        <span className="serial-number">
                          {index + 1}
                        </span>
                      </td>

                      <td className="username">
                        {[user.firstName, user.lastName]
                          .filter(Boolean).join(' ') || '-'}
                      </td>

                      <td>{user.contactNumber || '-'}</td>
                      <td>{user.email || '-'}</td>
                      <td>**********</td>
                      <td>{user.place || '-'}</td>
                      <td>{formatDate(user.dateOfBirth)}</td>
                      <td>
                        <span className="age-badge">
                          {getAge(user.dateOfBirth)}
                        </span>
                      </td>
                      <td className="delete-icon-cell">
                        <button
                          type="button"
                          aria-label={`Delete ${user.firstName || 'user'}`}
                          onClick={() => setPendingDelete({ id: user.id, firstName: user.firstName })}
                        >
                          <DeleteIcon />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
    <ConfirmDialog
      open={Boolean(pendingDelete)}
      title="Delete this user?"
      description={
        pendingDelete
          ? `Remove ${pendingDelete.firstName || 'this user'}'s account permanently?`
          : ''
      }
      confirmLabel="Delete user"
      destructive
      onCancel={() => setPendingDelete(null)}
      onConfirm={handleDelete}
    />
    </>
  )
}

export default Users
