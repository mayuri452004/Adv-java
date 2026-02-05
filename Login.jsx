import axios from "axios"
import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import './Login.css'

function Login({ setIsLoggedIn }) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const login = async (e) => {
    e.preventDefault()

    if (!username.trim()) {
      alert("Username required")
      return
    }

    if (!password.trim()) {
      alert("Password required")
      return
    }

    try {
      // 🔴 ADMIN login (hardcoded)
      if (username.toLowerCase() === "mayuri" && password === "mayuri@45") {
        localStorage.setItem("isLoggedIn", "true")
        localStorage.setItem("role", "ADMIN")
        localStorage.setItem("studentId", "1")
        localStorage.setItem("username", "mayuri")

        setIsLoggedIn(true)
        navigate("/")
        return
      } else if (username.toLowerCase() === "mayuri") {
        alert("Invalid password for admin")
        return
      }

      // 🔹 STUDENT login (fetch from backend)
      const res = await axios.post("http://localhost:8080/student/login", {
        username,
        password
      })

      // ✅ Login success → save to localStorage
      localStorage.setItem("isLoggedIn", "true")
      localStorage.setItem("role", "STUDENT")
      localStorage.setItem("studentId", res.data.id)
      localStorage.setItem("username", res.data.username)

      setIsLoggedIn(true)
      alert("Login successful")
      navigate("/")

    } catch (err) {
      // 🔹 User not registered → redirect to registration
      if (err.response?.status === 500 && err.response.data.message === "User not found") {
        alert("You are not registered. Please register first.")
        navigate("/register")
      } else if (err.response?.status === 500 && err.response.data.message === "Invalid password") {
        alert("Invalid password")
      } else {
        alert("Login failed")
        navigate("/registration")
      }
      console.error(err)
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">

      <h2 className="login-title">Login</h2>
      <form onSubmit={login}>
        <div className="input-group">
        <input className="login-input"
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          />
          </div>
    
        <div className="input-group">
        <input className="login-input"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          />
          </div>
 
        <button type="submit" className="login-btn1">Login</button>
      </form>
    </div>
      </div>
  )
}

export default Login
