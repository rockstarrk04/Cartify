import React from 'react'

const UsersLogin = () => {
  return (
    <>
    
        <form autoComplete="off">
            <input type='email' placeholder='User Email Address' autoComplete="off"></input>
            <input type='password' placeholder='Enter Password' autoComplete="off"></input>
            <button>User Login</button>
        </form>
    </>
  )
}

export default UsersLogin