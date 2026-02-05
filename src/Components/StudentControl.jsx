import React, { useEffect, useState } from 'react'
import axios from 'axios'
import "./StudentControl.css"
function StudentControl() {

  const [student, setStudent] = useState([])
  const [edit, setEdit] = useState(null)
  const [editData, setEditData] = useState({
    name: "",
    age: "",
    city: "",
    course: "",
    college: "",
    email: ""
  })

  // 🔹 GET students
  const fetchStudents = async () => {
    try {
      const res = await axios.get("https://student-backend-qkbv.onrender.com/api/get")
      setStudent(res.data.data)
    } catch (error) {
      console.error("Error in fetching student:", error.message)
    }
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  // 🔹 DELETE student
  const deleteStudent = async (id) => {
    try {
      await axios.delete(`https://student-backend-qkbv.onrender.com/api/delete/${id}`)
      fetchStudents()
    } catch (error) {
      console.log("Error deleting student:", error.message)
    }
  }

  // 🔹 EDIT button
  const editStudent = (s) => {
    setEdit(s._id)
    setEditData({
      name:s.name,
      age:s.age,
      city:s.city,
      course:s.course,
      college:s.college,
      email:s.email,
    })
  }

  // 🔹 UPDATE student
  const updateStudent = async (id) => {
    try {
      await axios.put(
        `https://student-backend-qkbv.onrender.com/api/put/${id}`,
        editData
      )
      setEdit(null)
      fetchStudents()
    } catch (error) {
      console.error("Error updating student:", error.message)
    }
  }

  return (
    <div className="student-control">
      <h2>Student Control Panel</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>City</th>
            <th>Course</th>
            <th>College</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {student.map(s=>(
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.age}</td>
              <td>{s.city}</td>
              <td>{s.course}</td>
              <td>{s.college}</td>
              <td>{s.email}</td>
              <td>
                <button className="edit-btn" onClick={()=>editStudent(s)}>Edit</button>
                <button className="delete-btn" onClick={()=>deleteStudent(s._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* {edit &&(
        <div>
          <h3>Edit Form</h3>
          <input placeholder='Name' value={editData.name} onChange={(e)=> setEditData({...editData,name:e.target.value})}/>
          <input placeholder='Age' value={editData.age} onChange={(e)=> setEditData({...editData,age:e.target.value})}/>
          <input placeholder='City' value={editData.city} onChange={(e)=> setEditData({...editData,city:e.target.value})}/>
          <input placeholder='Course' value={editData.course} onChange={(e)=> setEditData({...editData,course:e.target.value})}/>
          <input placeholder='College' value={editData.college} onChange={(e)=> setEditData({...editData,college:e.target.value})}/>
          <input placeholder='Email' value={editData.email} onChange={(e)=> setEditData({...editData,email:e.target.value})}/>
          <button onClick={()=>updateStudent(edit)}>Update</button>
        </div>
      )} */}
      {edit && (
  <div className="modal-overlay">
    <div className="modal">
      <h3>Edit Student</h3>

      <input placeholder='Name' value={editData.name}
        onChange={(e)=> setEditData({...editData,name:e.target.value})}/>

      <input placeholder='Age' value={editData.age}
        onChange={(e)=> setEditData({...editData,age:e.target.value})}/>

      <input placeholder='City' value={editData.city}
        onChange={(e)=> setEditData({...editData,city:e.target.value})}/>

      <input placeholder='Course' value={editData.course}
        onChange={(e)=> setEditData({...editData,course:e.target.value})}/>

      <input placeholder='College' value={editData.college}
        onChange={(e)=> setEditData({...editData,college:e.target.value})}/>

      <input placeholder='Email' value={editData.email}
        onChange={(e)=> setEditData({...editData,email:e.target.value})}/>

      <div className="modal-buttons">
        <button onClick={()=>updateStudent(edit)}>Update</button>
        <button className="cancel-btn" onClick={()=>setEdit(null)}>Cancel</button>
      </div>
    </div>
  </div>
)}

    </div>
  )
}

export default StudentControl
