import React from 'react'
import Footer from '../Components/Footer'
import About from '../Components/About'
import "./../assets/styles.css"
import Menu from '../Components/Menu'



export default function AboutPage() {
  return (
    <>
      <Menu />
      <div className="banner-page">
          <h1>ABOUTPAGE</h1>
      </div>
      <About />
      <Footer />  
    </>
  )
}
