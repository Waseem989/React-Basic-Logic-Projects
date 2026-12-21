import React from 'react'
import Navbar from './components/Navbar';
import { useLocation } from 'react-router-dom'

const App = () => {
const isownerPath=useLocation().pathname.includes("owner");
  return (
    <div>
       {!isownerPath && <Navbar/>}
    </div>
  )
}

export default App
