import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Signup from './Components/Signup'
import Login from './Components/Login'
import StudentForm from './Components/StudentForm'
import StudentControl from './Components/StudentControl'
import Navbar from './Components/Navbar'
function App() {
  return (
  <div>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Signup/>} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/studentForm" element={<StudentForm/>}/>
      <Route path='/studentControll' element={<StudentControl/>}/>
    </Routes>
  
  </div>
    
  )
}

export default App