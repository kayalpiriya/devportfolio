import { useState } from 'react'
import Navbar from './components/navbar'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './components/home'
import About from './components/about'
import Contact from './components/contact'
import Footer from './components/footer'
import UserDetails from './components/detail'

function App() {


  return (
    <>
      <Navbar></Navbar>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>
        <Route path="/user/:id" element={<UserDetails />} />
      </Routes>
      <Footer></Footer>
    </>
  )
}

export default App;
