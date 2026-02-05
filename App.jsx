import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import { useState } from 'react'
import Homepage from './Homepage'
import Course from './Course'
import Student from './Student'
import Profile from './Profile'
import CourseDetails from './CourseDetails'
import Login from './Login'
import Registration from './Registration'
import './App.css'

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  )

  return (
    <BrowserRouter>
<div className='navbar'>

      <Link to="/" className='home-link'>Home</Link>
      <Link to="/registration" className='registration-link'>Registration</Link>
</div>

      <Routes>

        <Route path="/" element={
         
              <Homepage isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
             
        } />

<Route path='/registration' element={<Registration/>}/>
        <Route
          path="/login"
          element={<Login setIsLoggedIn={setIsLoggedIn} />}
        />

        <Route
          path="/course"
          element={
            isLoggedIn ? <Course /> : <Navigate to="/login" />
          }
        />

        <Route
          path="/course/:id"
          element={
            isLoggedIn ? <CourseDetails /> : <Navigate to="/login" />
          }
        />

        <Route path="/student" element={<Student />} />
        <Route path="/profile" element={<Profile />} />

      </Routes>

    </BrowserRouter>
  )
}

export default App
