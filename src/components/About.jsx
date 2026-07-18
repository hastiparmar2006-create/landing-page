import React from 'react'
import about from '../assets/about.png'
import { FaCheck } from "react-icons/fa";

const About = () => {
    return (
        <>
            <section className='scroll-mt-23 py-8 bg-[#faf7f2]' id='about'>
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-1 items-center">
                    <img
                        src={about} alt="about" className="rounded-2xl h-80 w-110" />


                    <div>
                        <p className='text-l flex items-center py-2 text-amber-900'>ABOUT US</p>
                        <h2 className='text-4xl font-bold font-serif'>We Design, You Live</h2>
                        <p className='font-normal text-black-50 py-4'>Craftify is more than just a furniture store. We bring life to <br></br>
                            your spaces with designs that are modern, stylish and <br></br> made for your comfort</p>

                        <div className="space-y-4">

                            <div className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center">
                                    <FaCheck className="text-[10px]" />
                                </div>
                                <p>Unique and modern furniture collection</p>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center">
                                    <FaCheck className="text-[10px]" />
                                </div>
                                <p>Affordable prices for everyone</p>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center">
                                    <FaCheck className="text-[10px]" />
                                </div>
                                <p>Committed to quality and customer satisfaction</p>

                            </div>
                            <button className='bg-black text-white px-8 py-4 rounded-lg'>Learn More About Us</button>
                        </div>
                    </div>




                </div>
            </section>
        </>
    )
}

export default About