import axios from 'axios'
import React, { useEffect, useState } from 'react'
import './Profile.css'

function Profile() {
  const girl = "https://cdn-icons-png.flaticon.com/512/3135/3135789.png"
  const boy = "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
  const studentId = localStorage.getItem("studentId")
  const[student,setStudent]=useState(null)

  useEffect(()=>{
    fetchProfile()
  },[])
  const fetchProfile = async()=>{
    const response = await axios.get(`http://localhost:8080/student/${studentId}/profile`)
    console.log(response.data);
    
    setStudent(response.data)
  }
  
  const removeCourse =async (courseId)=>{
   await axios.delete(`http://localhost:8080/student/${studentId}/remove/${courseId}`)
    fetchProfile()
  }
  if(!student) 
    return <h3>Loading...</h3>


  const getAvatar = ()=>{
    const username = student?.username?.toLowerCase() || ""
    if(username.endsWith("a") || username.endsWith("i")){
      return girl
    }else{
      return boy
    }
  }
  return (
    <div className='profile-container'>
      <div className='profile-card'>
        <div style={{display:"flex",margin:"10px"}}>

        <img 
  src={getAvatar()} 
  width="80" 
  alt="student avatar"
/>
        <div className='profile-header'>

       
      
      <div className='student-name'>{student.username}</div>
  </div>
</div>

      <h3>selected course</h3>
      <div className='course-list'>

      {
        (student.course || []).map((c)=>(
          <div key={c.id} className='course-card'>
            <div className='course-info'>
            <h4>{c.name}</h4>
            <p className='duration'>{c.duration}</p>
            </div>
            <button className='remove-btn' onClick={()=>removeCourse(c.id)}>Remove course</button>
          </div>
        ))
      }
      
       </div>
      </div>
    </div>
  )
}

export default Profile