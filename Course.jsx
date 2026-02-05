import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './Course.css'

function Course() {


  const role = localStorage.getItem("role")?.toUpperCase()
  const studentId = localStorage.getItem("studentId")
  console.log("ROLE:", role)
console.log("STUDENT ID:", studentId)
 
  const [course, setCourse] = useState([])
  const [form, setForm] = useState({
    name: "",
    duration: "",
    description: ""
  })

  useEffect(() => {
    fetchCourse()
  }, [])

  // 🔹 Fetch courses (ADMIN + STUDENT both see admin courses)
  const fetchCourse = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/course/allcourse"
      )
      setCourse(response.data)
    } catch (err) {
      console.log(err)
    }
  }

  // 🔹 ADMIN add course
  const addCourse = async () => {
    try {
      await axios.post(
        "http://localhost:8080/course/add?role=ADMIN",
        form
      )

      alert("Course added")
      fetchCourse()
      setForm({ name: "", duration: "", description: "" })

    } catch (error) {
      alert("Error while adding course")
    }
  }

  // 🔹 ADMIN delete course
  const deleteCourse = async (id) => {
    try {
      await axios.delete(
        `http://localhost:8080/course/delete/${id}?role=${role}`
      )

      alert("Course deleted")
      fetchCourse()

    } catch (error) {
      alert("Error while deleting course")
    }
  }

  // 🔹 STUDENT select course
  const selectCourse = async (courseId) => {
    try {
      await axios.post(
        `http://localhost:8080/student/${studentId}/select/${courseId}`
      )
      alert("Course selected")
    } catch (error) {
      alert("Error while selecting course")
    }
  }

  return (
    <div className='course-page'>

      
      {role === "ADMIN" && (
        <div className='add-course-wrapper'>
          <div className='add-course-card'>

            <div className='card-title'>
              <h3>Add courses</h3>
              <p className='sub-text'>
                Fill in the course details to update the catalog.
              </p>
            </div>

            <input
              type="text"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              placeholder='name'
            /><br />

            <input
              type="text"
              value={form.duration}
              onChange={(e) =>
                setForm({ ...form, duration: e.target.value })
              }
              placeholder='duration'
            /><br />

            <textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder='description'
            />

            <button onClick={addCourse} className='add-btn'>
              Add course
            </button>
          </div>
        </div>
      )}

      {/* ================= COURSE LIST ================= */}
      
 

      <div className='all-course-header'>
        <h3>All courses</h3>
        <span className='view-all'>View All</span>
      </div>

      <div className='courses-list'>
        {course.map((c) => (
          <div className='course-item' key={c.id}>

            <div className='course-top'>
              <div className='course-icon'>{`</>`}</div>
              <div>
                <h3>{c.name}</h3>
                <span>{c.duration}</span>
              </div>
             
            </div>

            <p className='course-desc'>{c.description}</p>

            <div className='course-actions'>
              

              {/* STUDENT SELECT */}
              {role === "STUDENT" && (
                <button
                  onClick={() => selectCourse(c.id)}
                  className='selectbtn'
                >
                  Select Course
                </button>
              )}
            </div>

            {/* ADMIN DELETE */}
            {role === "ADMIN" && (
              <button
                onClick={() => deleteCourse(c.id)}
                className='delbtn'
              >
                Delete
              </button>
            )}

          </div>
        ))}
      </div>

    </div>
  )
}

export default Course
