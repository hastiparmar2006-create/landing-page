import React from 'react'
import user from '../assets/user.png'
import { FaQuoteLeft } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { FaUserGroup } from "react-icons/fa6";
import { FaEarthAmericas } from "react-icons/fa6";
import { FaBriefcase } from "react-icons/fa";
import { BsBoxSeamFill } from "react-icons/bs";


const Customers1 = [
    {
        name: "Neha R.",
        location: "New York",
        image: user,
        review: "The quality and design of the furniture is outstanding.It completely transformed my living room!"
    },

    {
        name: "Jemes N.",
        location: "London,UK",
        image: user,
        review: "Craftify has the perfect pieces for every corner of my home.Highly recommended!"
    },

    {
        name: "Sophia L.",
        location: "sydney,Austraila",
        image: user,
        review: "Amazing customers services and fast delivery.I'm in love with my new sofa!! "
    },


];

const Customers = () => {
    return (
        <>
            <section className='py-3 bg-[#faf7f2]'>

                <div className='max-w-7xl mx-auto px-6'>

                    <p className='text-l flex justify-center items-center py-2 text-amber-900'>TESTIMONIALS</p>

                    <h2 className='text-4xl font-serif font-bold mt-0 flex items-center justify-center'>What Our Customers Say</h2>

                    <p className='text-gray-500 mt-2 flex items-center justify-center'>Real Stories from happy customers who love our furniture.</p>

                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12'>

                        {Customers1.map((item, index) => (

                            <div key={index} className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition">

                                <FaQuoteLeft className="text-2xl text-black mb-6" />

                                <p className="text-gray-600 leading-7">
                                    {item.review}
                                </p>

                                <div className="flex justify-between items-center mt-8">

                                    <div className="flex items-center gap-4">

                                        <img src={item.image} alt={item.name} className="w-14 h-14 rounded-full object-cover" />

                                        <div className=''>
                                            <h4 className="font-bold">
                                                {item.name}
                                            </h4>

                                            <p className="text-gray-500 text-sm">
                                                {item.location}
                                            </p>

                                        </div>
                                        <div className='flex justify-end mt-2'>
                                            <div className="flex gap-1 text-yellow-400 items-end ml-16 mt-8">
                                                <FaStar />
                                                <FaStar />
                                                <FaStar />
                                                <FaStar />
                                                <FaStar />
                                            </div>
                                        </div>

                                    </div>

                                </div>

                            </div>
                        ))}
                    </div>

                </div>

                <div className="max-w-7xl mx-auto bg-[#916F53] rounded-3xl px-10 py-8 flex flex-col md:flex-row justify-between items-center mt-12">

                    <div className='flex items-center '>
                        <FaBriefcase size={25} className='text-white mr-4' />
                        <div className='flex flex-col'>
                            <h2 className='text-3xl font-bold text-white'>5+</h2>
                            <p className='text-gray-200 font-light text-sm '>Years Experience</p>
                        </div>
                    </div>

                    <div className='flex items-center'>
                        <FaUserGroup size={25} className='text-white mr-4' />
                        <div className='flex flex-col'>
                            <h2 className='text-3xl font-bold text-white'>10K+</h2>
                        <p className='text-gray-200 font-light text-sm'>Happy Customers</p></div>
                    </div>

                    <div className='flex items-center'>
                        <BsBoxSeamFill size={25} className='text-white mr-4' />
                        <div className='flex flex-col'>
                            <h2 className='text-3xl font-bold text-white'>500+</h2>
                        <p className='text-gray-200 font-light text-sm'>Products Available</p>
                        </div>
                    </div>

                    <div className='flex items-center'>
                        <FaEarthAmericas size={25} className='text-white mr-4' />
                        <div className='flex flex-col'>
                            <h2 className='text-3xl font-bold text-white'>30+</h2>
                        <p className='text-gray-200 font-light text-sm'>Countries Served</p>
                        </div>
                    </div>

                </div>

            </section>
        </>
    )
}

export default Customers