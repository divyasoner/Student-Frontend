import React, { useState } from 'react'
import { Link, useNavigate } from "react-router-dom"
import axios from 'axios'

function Login() {
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")

  const navigate = useNavigate()
  const handlesubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post("https://student-backend-qkbv.onrender.com/api/login", { email, password })
      console.log(res.data)
      if (res.data.success) {
        alert("login successful")
        setemail("")
        setpassword("")
        navigate("/studentForm")
      }
      
      
    } catch (err) {
      console.error(err.response?.data || err.message)
    }
  }

  return (
    <div>
      <form onSubmit={handlesubmit}>
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setemail(e.target.value)}
        />
        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setpassword(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default Login