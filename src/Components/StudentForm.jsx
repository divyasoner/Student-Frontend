import React, { useState } from 'react'
import axios from 'axios'
import "./Signup.css";
import {Link,useNavigate} from "react-router-dom"
function StudentForm() {
    const[name,setName]=useState("")
    const[age,setAge]=useState("")
    const[city,setCity]=useState("")
    const[course,setCourse]=useState("")
    const[college,setCollege]=useState("")
    const[email,setEmail]=useState("")

    const navigate=useNavigate()

    const handlesubmit = async(e)=>{
        e.preventDefault()
        try{
            const res=await axios.post("https://student-backend-qkbv.onrender.com/api/add",
                {name,age,city,course,college,email}
            )
            console.log(res.data)
            alert("Student Added Successfully")
            setName("")
            setAge("")
            setCity("")
            setCourse("")
            setCollege("")
            setEmail("")
           navigate("/studentControll")
        }catch(e){
            console.log("Error in submiting form")
        }
    }
    
  return (
    <div>
        
        <form onSubmit={handlesubmit}>
            <input type='text' placeholder='enter your name' value={name} onChange={(e)=>setName(e.target.value)}/>
            <input type='number' placeholder='enter your age' value={age} onChange={(e)=>setAge(e.target.value)}/>
            <input type='text' placeholder='enter your city' value={city} onChange={(e)=>setCity(e.target.value)}/>
            <input type='text' placeholder='enter your course' value={course} onChange={(e)=>setCourse(e.target.value)}/>
            <input type='text' placeholder='enter your college' value={college} onChange={(e)=>setCollege(e.target.value)}/>
            <input type='text' placeholder='enter your email' value={email} onChange={(e)=>setEmail(e.target.value)}/>
            <button type='submit'>Submit</button>
        </form>
    </div>
  )
}

export default StudentForm