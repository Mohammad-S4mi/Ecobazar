import React from 'react';
import { FaArrowRightLong } from 'react-icons/fa6';
import { TiTick } from 'react-icons/ti';
import { Link } from 'react-router';

const Store = () => {
    return (
        <section id='foodStore' className='bg-gray-scale-gray-50 px-3 lg:px-0 py-[30px] lg:py-[80px] '>
            <div className="grid container lg:grid-cols-2">
                <div className="thumbnail lg:col-span-1 flex items-center justify-center lg:gap-6">
                    <img className='lg:max-w-[276px] hidden lg:block' src="/Images/store1.png" alt="Store 1" />
                    <img className='lg:max-w-[444px] ' src="/Images/store2.png" alt="Store 2" />
                </div>
                <div className="details grid justify-center items-center lg:px-20 col-span-1">
                    <h1 className='font-semibold lg:text-[40px] mb-[26px] mt-7 lg:mt-0 text-[20px] leading-[120%] text-gray-scale-gray-900'>100% Trusted Organic Food Store</h1>
                    <h3 className='flex font-medium text-lg leading-[150%] text-gray-scale-gray-900 items-center gap-2'>
                        <span className='bg-branding-success p-2 rounded-full text-white'><TiTick /></span>Healthy & natural food for lovers of healthy food.
                    </h3>
                    <p className='lg:ml-10 mt-[10px] mb-[26px] font-normal text-sm leading-[150%] text-gray-scale-gray-500'>Ut quis tempus erat. Phasellus euismod bibendum magna non tristique. Pellentesque semper vestibulum elit sed condimentum. Nunc pretium fermentum interdum. </p>
                    <h3 className='flex font-medium text-lg leading-[150%] text-gray-scale-gray-900 items-center gap-2'>
                        <span className='bg-branding-success p-2 rounded-full text-white'><TiTick /></span>Healthy & natural food for lovers of healthy food.
                    </h3>
                    <p className='lg:ml-10 mt-[10px] mb-[26px] font-normal text-sm leading-[150%] text-gray-scale-gray-500'>Ut quis tempus erat. Phasellus euismod bibendum magna non tristique. Pellentesque semper vestibulum elit sed condimentum. Nunc pretium fermentum interdum. </p>

                    <Link to="/" className="btn">Shop Now <FaArrowRightLong /></Link>
                </div>
            </div>
        </section>
    );
};

export default Store;