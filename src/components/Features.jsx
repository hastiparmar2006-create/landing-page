import React from 'react'
import { MdChair } from "react-icons/md";
import { FaMedal } from "react-icons/fa6";
import { FaTruck } from "react-icons/fa";
import { MdHeadsetMic } from "react-icons/md";

const features = [
    {
        title: "Modern Design",
        desc: "Modern and aesthetic designs and enhance your spacex ",
        icon: <MdChair size={40}/>,
    },
    {
        title: "High Quality",
        desc: "Premium quality materials for durability and long-lasting use",
        icon: <FaMedal size={40}/>,
    },
    {
        title: "Fast Delivery",
        desc: "Quick and reliable delivery to your doorstep",
        icon: <FaTruck size={40}/>,
    },
    {
        title: "24/7 Support",
        desc: "we are always here to help you anytime you need ",
        icon: < MdHeadsetMic size={40}  />,
    },
];

const Features = () => {
    return (
        <>
            <section className='scroll-mt-23 py-8 bg-mauve-100' id='features'>

                <div className='max-w-7xl mx-auto px-6'>

                    <p className='text-l flex justify-center items-center py-2 text-amber-900'>FEATURES</p>
                    <h1 className='text-4xl flex justify-center items-center font-serif'>Why Choose Craftify?</h1>
                    <p className='text-l flex justify-center items-center text-neutral-500 py-3 px-3'>We Provide the best experience with our unique <br></br>
                        features and high quality products.
                    </p>
                                                                                    
                    <div className='mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 '>

                        {features.map((item) => (


                            <div key={item.title} className=" bg-white p-8 rounded-2xl shadow text-center">

                                <div
                                    className=" w-24 h-24 rounded-full bg-[#f7e8d8] flex items-center justify-center mx-auto mb-8">
                                    {item.icon}
                                </div>
                                <h4 className="text-2xl font-bold">
                                    {item.title}
                                </h4>

                                <p className="mt-4 text-gray-500 ">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}

export default Features