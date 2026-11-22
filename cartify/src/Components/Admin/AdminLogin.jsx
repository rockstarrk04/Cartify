import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const AdminLogin = () => {

  let [formData,setFormdata] = useState({email:"",password:""})
  let [errorMsz,setErrorMsz] = useState("")

  const navigate = useNavigate()

  let handleInput = (e) => {
    let key = e.target.name
    let val = e.target.value
    console.log(key,val);

    setFormdata({
      ...formData,
      [key] : val
    })
  }

  let handleSubmit = (e) =>{
    e.preventDefault()
    let input = e.target
    let {email,password} = formData
    let credentials = {
      admin_email : "admin@gmail.com",
      admin_password : "admin@123"
    }
  
    let {admin_email,admin_password} = credentials 


    let errBorder = 'solid 2px red'
    let successBorder = 'solid 2px green'
    if(email === admin_email){
      input [0].style.border = successBorder
      if(password === admin_password){
        input [1].style.border = successBorder
        toast.success(`Login Success`)
        setErrorMsz("")
        setFormdata({email:"",password:""})
        navigate("/adminportal")
        
      }else{
        input[1].style.border = errBorder
        toast.error(`Password is invalid`)
        setErrorMsz(<span style={{color:'red'}}>Password is invalid</span>)
      
      }
    } else{
      input[0].style.border = errBorder
      toast.error(`Email is invalid`)
      setErrorMsz(<span style={{color:'red'}}>Email is invalid</span>)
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

            
            <button>Admin Login</button>
        </form>
    </>
  )
}

export default AdminLogin