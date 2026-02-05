import axios from 'axios'
import React, { useEffect, useState } from 'react'
import './Student.css'


function Student() {

  const [showdata, setShowdata] = useState([])
  const role = localStorage.getItem("role")

  useEffect(() => {
    if (role === "ADMIN") {
      fetchSelectedStudents()
    }
  }, [])

  const fetchSelectedStudents = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/student/selected"
      )
      setShowdata(response.data)
    } catch (error) {
      console.log("Error fetching students", error)
    }
  }

  // 🔐 block non-admin
  if (role !== "ADMIN") {
    return <h2 style={{ padding: "20px" }}>Access Denied</h2>
  }

  return (
    <div>
      <div className="tablecard">
        <div className="tableheader">
          <h2>Selected Students</h2>
        </div>

        <table className="table">
          <thead className="thead">
            <tr className="tr">
              <th className="th">STUDENT NAME</th>
              <th className="th">SELECTED COURSES</th>
            </tr>
          </thead>

          <tbody>
            {showdata.length === 0 ? (
              <tr>
                <td colSpan="2" style={{ textAlign: "center" }}>
                  No student selected any course
                </td>
              </tr>
            ) : (
              showdata.map((val, index) => (
                <tr key={index}>
                  <td className="td">{val.username}</td>
                  <td className="td">
                    {val.course.map((c, i) => (
                      <span key={i}>
                        {c.name}
                        {i !== val.course.length - 1 && ", "}
                      </span>
                    ))}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Student
