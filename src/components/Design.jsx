import React from 'react'

import gallery1 from "../assets/gallery1.png";
import galleryy2 from "../assets/galleryy2.png";
import gallery3 from "../assets/gallery3.png";
import gallery from "../assets/gallery.png";
import gallery5 from "../assets/gallery5.png";

const images = [
    gallery1,
    galleryy2,
    gallery3,
    gallery,
    gallery5,
];

const Design = () => {
    return (
        <>
            <section className='py-8 bg-[#faf7f2]'>
                <div className='max-w-7xl mx-auto px-6'>
                    <p className='text-l flex justify-center items-center py-2 text-amber-900'>GET INSPIRED</p>
                    <h2 className='text-4xl font-serif font-bold mt-0 flex items-center justify-center'>Design Ideas For Every Space</h2>
                    <p className='text-gray-500 mt-2 flex items-center justify-center'>Explore beautiful setup and find the perfect inspiration for your home.</p>

                    <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 mt-8'>
                        {images.map((image, index) => (
                            
                            <div key={index} className="overflow-hidden rounded-2xl shadow-md group cursor-pointer">

                                <img src={image} alt="" className="w-full h-48 object-cover transition duration-500 group-hover:scale-110" />

                            </div>

                        ))}

                    </div>

                    <div className='flex justify-center mt-4'>
                        <button className='bg-[#916F53] text-white px-5 py-3 rounded-lg '>Explore More Ideas</button>
                    </div>

                </div>
            </section>
        </>
    )
}

export default Design