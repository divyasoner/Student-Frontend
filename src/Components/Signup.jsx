import React, { useState } from 'react'
import axios from 'axios';
import "./Signup.css";
import {Link,useNavigate} from "react-router-dom"

function Signup() {
    const[name,setname]=useState("")
    const[email,setemail]=useState("")
    const[password,setpassword]=useState("")
    const navigate = useNavigate()

    const handlesubmit = async(e)=>{
        e.preventDefault()
        try{
            const res = await axios.post("https://student-backend-qkbv.onrender.com/api/signup",
                {name,email,password}
            )
            console.log(res.data)
            alert("Signup successfully done")
            setname("")
            setemail("")
            setpassword("")
            navigate("/login");
        }catch(err){
            console.log(err.response?.data||err.message)
        }

    }
  return (
    <div>
        <form onSubmit={handlesubmit}>
            <input 
                 type='text' 
                 placeholder='Enter your name' 
                 value={name}
                 onChange={(e)=>setname(e.target.value)}
            />
            <input 
                 type='email' 
                 placeholder='Enter your email' 
                 value={email}
                 onChange={(e)=>setemail(e.target.value)}
            />
            <input 
                 type='password' 
                 placeholder='Enter your password' 
                 value={password}
                 onChange={(e)=>setpassword(e.target.value)}
            />
            <button type='Submit'>SIGNUP</button>
        </form>
    </div>
  )
}

export default Signup