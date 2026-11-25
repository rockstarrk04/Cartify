import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../../assets/style/Users.css'

const Users = () => {
    const navigate = useNavigate()
  return (
    <div className="users">
      <div className="users-container">
        <div className="head">
          <div>
            <p className="eyebrow">Administration</p>
            <h1>User Management</h1>
          </div>

          <button
            type="button"
            className="add-user-button"
            onClick={() => navigate('/adminportal/addusers')}
          >
            <span aria-hidden="true">+</span>
            Add User
          </button>
        </div>

        <section className="users-card" aria-label="User list">
          <div className="users-toolbar">
            <div className="search-field">
              <span aria-hidden="true" className="search-icon"></span>
              <input type="search" placeholder="Search users" aria-label="Search users" />
            </div>
            <span className="user-count">0 users</span>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Contact</th>
                  <th>Place</th>
                  <th>Date of birth</th>
                  <th aria-label="Actions"></th>
                </tr>
              </thead>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Users
