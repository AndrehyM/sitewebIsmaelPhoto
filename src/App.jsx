import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import  'bootstrap-icons/font/bootstrap-icons.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

function App({ children }) {


  return (
    <>
    <Navbar />
    <main>{children} </main>
    <Footer />
    </>
  )
}

export default App
