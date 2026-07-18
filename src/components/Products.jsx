import React from 'react'
import { FaStar } from "react-icons/fa";

import products1 from '../assets/products1.png'
import products2 from '../assets/products2.png'
import products3 from '../assets/products3.png'
import product4 from '../assets/product4.png'
import products5 from '../assets/products5.png'

const Products1 = [
    {
        id: 1,
        title: "Cozy Armchair",
        price: "₹25000",
        rating: "4.8",
        image: products1,
    },
    {
        id: 2,
        title: "Wooden Side Table",
        price: "₹4000",
        rating: "4.7",
        image: products2,
    },
    {
        id: 3,
        title: "Modern Sofa",
        price: "₹9000",
        rating: "4.9",
        image: products3,
    },
    {

        id: 4,
        title: "Minimalist Lamp",
        price: "₹3000",
        rating: "4.6",
        image: product4,
    },
    {
        id: 5,
        title: "Dinning Chair",
        price: "₹2000",
        rating: "4.9",
        image: products5,
    }
];

const Products = () => {
    return (
        <>
            <section className='scroll-mt-23' id='pricing'>
                <div className='py-3 bg-[#faf7f2]'>
                    <div className='max-w-7xl mx-auto px-6'>
                        <p className='text-l flex justify-center items-center py-2 text-amber-900'>BEST SELLING</p>
                        <h2 className='text-4xl font-serif font-bold mt-0 flex items-center justify-center'>Our Popular Products</h2>
                        <p className='text-gray-500 mt-2 flex items-center justify-center'>Handpicked designs that our customers love the most.</p>

                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-7'>

                            {Products1.map((item) => (
                                <div key={item.id} className='bg-white rounded-3xl shadow-md hover:shadow-xl transition overflow-hidden'>

                                    <div className='relative'>
                                        <img src={item.image} alt={item.title} className='h-48 w-full object-cover' />
                                    </div>

                                    <div className="p-5">

                                        <h3 className="text-l font-serif font-semibold">
                                            {item.title}
                                        </h3>

                                        <div className="flex items-center gap-1 mt-3">

                                            <FaStar className="text-yellow-400" />
                                            <FaStar className="text-yellow-400" />
                                            <FaStar className="text-yellow-400" />
                                            <FaStar className="text-yellow-400" />
                                            <FaStar className="text-yellow-400" />

                                            <span className="text-gray-500 ml-2">
                                                {item.rating}
                                            </span>

                                        </div>

                                        <h4 className="text-2xl font-bold mt-4">
                                            {item.price}
                                        </h4>

                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="flex justify-center mt-6">

                            <button className="bg-[#9A6E4D] hover:bg-[#845b3d] text-white px-8 py-4 rounded-xl flex items-center gap-3 text-lg font-medium">
                                View All Products
                            </button>

                        </div>

                    </div>

                </div>

            </section >
        </>
    )
}

export default Products