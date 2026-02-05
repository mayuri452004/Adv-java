import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Registration.css'

function Registration() {
  const navigate = useNavigate()
const[show,setShow]=useState(false)
  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: ""
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (form.password !== form.confirmPassword) {
      alert("Password and Confirm Password must match")
      return
    }

    try {
      await axios.post("http://localhost:8080/student/register", {
        username: form.username,
        password: form.password,
        confirmPassword: form.confirmPassword
      })

      alert("Registration successful")
      navigate("/login")

    } catch (err) {
      alert(err.response?.data?.message || "Registration failed")
    }
  }

  return (
    <div className='registration-container'>
      <h2>Student Registration</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Username"
          required
        />
<div className='password-box'>
        <input
          type={show ? "text":"password"}
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Password"
          required
          />
        <button type='button'className='eye-btn' onClick={()=>setShow(!show)}>👁</button>
          </div>
        <input
          type="password"
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm Password"
          required
        />

        <button type="submit">Register</button>
      </form>
      <div className='login-link'>
      Already have an account? <a href="/login">Login</a>
      </div>
    </div>
  )
}

export default Registration
