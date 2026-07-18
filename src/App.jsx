import React from 'react'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import Features from './components/Features'
import About from './components/About'
import Action from './components/Action'
import Footer from './components/Footer'
import Contact from './components/Contact'
import Design from './components/Design'
import Customers from './components/Customers'
import Products from './components/Products'


const App = () => {
  return (
   <>
  <Header />
  <HeroSection /> 
  <Features />
  <Products />
  <About />
  <Customers />
  <Design />
  <Action />
  <Contact />
  <Footer />
   </>
  )
}

export default App  