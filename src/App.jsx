import React from 'react'
import { BrowserRouter, Route,Routes } from 'react-router-dom'
import Work from './component/Work'
import About from './component/About'
import Contact from './component/Contact'
import Navbar from './component/Navbar'
import Footer from './component/Footer'

function App() {
  return (
    <>
    <BrowserRouter>
    <Navbar/>
  
    <Routes>
    <Route path='/' element={<Work/>} />
    <Route path='/Work' element={<Work/>} />
    <Route path='/About' element={<About/>} />
    <Route path='/Contact' element={<Contact/>} />
    </Routes>
    <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App