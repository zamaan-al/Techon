import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Register from './components/Register'
import { Route, Routes } from 'react-router-dom'
import Login from './components/Login'
import AddDepartment from './components/AddDepartment'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <Routes>
      <Route path='/register' element={<Register/>} />
      <Route path='/login' element={<Login/>} />
      <Route path='/add-department' element={<AddDepartment/>} />
    </Routes>
    
   </div>
  )
}

export default App
