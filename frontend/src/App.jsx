import React, { useState } from 'react'
import { ToastContainer } from 'react-toastify'
import Login from './Login.jsx'
import Home from './Home.jsx'


export const backendUrl = "http://localhost:4000"

const App = () => {

  const [token, setToken] = useState("")

  return (
    <div>
      <ToastContainer/>
      {
        token === "" ? (
          <Login setToken = {setToken}/>
        ) : (
          <Home setToken = {setToken}/>
        )
      }
    </div>
  )
}

export default App