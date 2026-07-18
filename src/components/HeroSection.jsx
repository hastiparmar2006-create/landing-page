import React from 'react'
import heroImage from '../assets/hero2.png'

const HeroSection = () => {
  return (
   <>
   <section className=' scroll-mt-23 h-[70vh] bg-cover bg-center flex items-center' style={{backgroundImage: `url(${heroImage})`,}} id='home'>

    <div className='absolute left-36 -mt-10 text-white' >

        <h1 className='text-4xl md:text-7xl font-bold text-white font-sans'>Create Beautiful</h1>
        <h1 className='text-4xl md:text-7xl font-bold text-white font-sans'>Spaces Easily.</h1>

        <p className='text-xl mt-6 max-w-xl text-white'>
            Craftify helps you design and decorate your <br></br>
            dream space with modern furniture <br></br>
              and unique ideas.   </p>

              <div className='mt-6 flex gap-8'>
                    <button className='bg-white text-black px-6 py-3 rounded-xl'>Explore Collection</button>
                    <button className='border border-white px-6 py-3 rounded-xl text-white'>Learn More</button>
              </div>
    </div>
   </section>
   </>
  )
}

export default HeroSection