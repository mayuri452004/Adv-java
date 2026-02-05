import React from "react"
import { Link, useNavigate } from "react-router-dom"
import "./App.css"

function Homepage({ isLoggedIn, setIsLoggedIn }) {
  const navigate = useNavigate()

  const logout = () => {
    localStorage.removeItem("isLoggedIn")
    localStorage.removeItem("role")
    localStorage.removeItem("studentId")
    setIsLoggedIn(false)
    navigate("/login")
  }

  return (
    <div className="layout">
      

      {/* ===== SIDEBAR ===== */}
      <div className="sidebar">
        <h2 className="logo">LearnHub</h2>

        <p className="itemactive">Dashboard</p>

        <Link to="/course" className="link">
          <p className="item">Courses</p>
        </Link>

        <Link to="/student" className="link">
          <p className="item">Student</p>
        </Link>

      

        <Link to="/profile" className="link">
          <p className="item">Profile</p>
        </Link>
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div className="main">

        {/* TOP BAR */}
        <div className="topbar">
          <div>

          <h3>Welcome to LearnHub {localStorage.getItem("username")}</h3>
         
<p style={{fontFamily:"sans-serif",fontSize:"15px"}}>Role: {localStorage.getItem("role")}</p>
          </div>


          {isLoggedIn ? (
            <button className="login-btn" onClick={logout}>
              Logout
            </button>
          ) : (
            <button
              className="login-btn"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
          )}
        </div>

        {/* SEARCH */}
       

        {/* POPULAR COURSES */}
        <h3>
          Popular Courses <span className="see" ><a href="/course">See all</a></span>
        </h3>

        <div className="courses">
          <div className="card">
            <span className="badge">BESTSELLER</span>
            <img src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl0Ez4tSCoI3bYCu-XvswB1mgC1ZlljUB8rw&s"} alt="" />
            <h4>React JS</h4>
            <p>Learn modern web development</p>
            ⭐ 4.9
          </div>

          <div className="card">
          <img src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYZCD0EEFjOZxrn9M4yODPcbwtp37ChlSAYQ&s"} alt="" />
            <h4>Adv Java</h4>
            <p>Master backend architecture</p>
            ⭐ 4.7
          </div>

          <div className="card">
            <img src={"https://img.freepik.com/free-vector/gradient-ui-ux-background_23-2149052117.jpg"} alt="UI UX" />
            <h4>UI/UX Design</h4>
            <p>Professional design principles</p>
            ⭐ 4.8
          </div>
        </div>

        {/* WHY CHOOSE US */}
        <h3>Why Choose Us?</h3>

        <div className="why">
          <div className="why-card">🎓 Expert Tutors</div>
          <div className="why-card">⏰ Flexible Learning</div>
          <div className="why-card">🏆 Certificate Programs</div>
        </div>

        <button className="join"> <a  className="join-link" href="/registration">Join Now</a></button>
      </div>
    </div>
  )
}

export default Homepage
