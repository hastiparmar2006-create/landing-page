import React from 'react'
import logo from '../assets/logo.png'

const Header = () => {
  return (
    <>
    <header className='sticky top-0 z-50  bg-white shadow-md'>
      <nav className='max-w-7xl mx-auto flex justify-between items-center px-6 py-5'>
        <div className='flex items-center gap-2'>
          <img src={logo} alt="logo" className='w-13 h-13' />
        <h1 className='text-3xl font-bold font-serif'>Craftify</h1>
        </div>

        <ul className='hidden md:flex gap-8'> 
          <li><a href="#home" className="text-black hover:text-[#d4b483] transition duration-300">Home</a></li>
          <li><a href="#features" className="text-black hover:text-[#d4b483] transition duration-300">Features</a></li>
          <li><a href="#about" className="text-black hover:text-[#d4b483] transition duration-300">About</a></li>
          <li><a href="#pricing" className="text-black hover:text-[#d4b483] transition duration-300">Pricing</a></li>
          <li><a href="#contact" className="text-black hover:text-[#d4b483] transition duration-300">Contact</a></li>
        </ul>

        <button className='bg-black text-white px-5 py-3 rounded-lg'>Get Started </button>
      </nav>

    </header>
    </>
  )
}

export default Header