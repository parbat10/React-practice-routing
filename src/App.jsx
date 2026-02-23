import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Nav from './Nav'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import Footer from './Footer'
import NotFound from './NotFound'
import Params from './Params'

const App = () => {
  return (
    <>
      <Nav />
      <Routes>
        <Route path=''element={<Home />}/>
        <Route path='/about' element={<About />}/>
        <Route path='/contact' element={<Contact />}/>
        <Route path='*' element={<NotFound/>}/>
        <Route path='/about/:name ' element={<Params/>}/>
      </Routes>
      <Footer />
    </>
  )
}

export default App