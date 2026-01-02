import React from 'react'
import Herosection from '../Components/Home/Herosection'
import About from '@/Components/Home/About'
import Navbar from '@/Components/Navigation/Navbar'
import Skills from '@/Components/Home/Skills'
import Contact from '@/Components/Home/Contact'
import Footer from '@/Components/Navigation/Footer'
import Projects from '@/Components/Home/Projects'



function page() {
  return (
    <div>
      <Navbar/>
      <Herosection/>
      <About/>
      <Skills/>
      <Projects/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default page
