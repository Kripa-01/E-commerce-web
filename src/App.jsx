import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home/Home'
import Login from './pages/auth/Login'
import Signup from './pages/auth/Signup'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
<Routes>
<Route path='/Login' element={<Login></Login>}/>
<Route path='/' element={<Home></Home>}/>
<Route path='/Signup' element={<Signup></Signup>}/>
</Routes>
    </>
  )
}

export default App
