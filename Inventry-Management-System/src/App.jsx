import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Products from './pages/Products'
import Navbar from './component/Navbar'

function App() {


  return (
    <>
    <Navbar/>
   <Products/>
    </>
  )
}

export default App
