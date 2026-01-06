import React from 'react';
import { RxCross2 } from 'react-icons/rx';
import { Link } from 'react-router';

const CartItems = () => {
    return (
        <div className='CartItems relative container overflow-y-auto h-[calc(100%-170px)]'>
            <div className='grid grid-cols-5 py-3 border-b border-b-gray-scale-gray-100 gap-3 justify-center items-center'>
            <Link to='#' className='flex gap-3 col-span-4 items-center'>
            <div className="cartImg ">
                <img src="/public/Images/orange.png" alt="" />
            </div>
            <div className="cartDetails col-span-3 font-normal text-sm text-gray-scale-gray-900 leading-[150%]">
                <p>Fresh Indian Orange</p>
                <p>1 Kg * 12.00</p>
            </div></Link>
            <span className='text-2xl col-span-1 cursor-pointer text-gray-scale-gray-500 border w-6 h-6 rounded-[50%] flex justify-center hover:text-red-500 transition-all duration-300 items-center'>
                <RxCross2/> 
            </span>
        </div>
            <div className='grid grid-cols-5 py-3 border-b border-b-gray-scale-gray-100 gap-3 justify-center items-center'>
            <Link to='#' className='flex gap-3 col-span-4 items-center'>
            <div className="cartImg ">
                <img src="/public/Images/orange.png" alt="" />
            </div>
            <div className="cartDetails col-span-3 font-normal text-sm text-gray-scale-gray-900 leading-[150%]">
                <p>Fresh Indian Orange</p>
                <p>1 Kg * 12.00</p>
            </div></Link>
            <span className='text-2xl col-span-1 cursor-pointer text-gray-scale-gray-500 border w-6 h-6 rounded-[50%] flex justify-center hover:text-red-500 transition-all duration-300 items-center'>
                <RxCross2/> 
            </span>
        </div>
           
            
        <div className='fixed bottom-0 left-3 opacity-100 bg-white w-[90%]'>
            <div className="flex justify-between text-base font-normal leading-[150%] text-gray-scale-gray-900 py-6">
                <p>2 Product</p>
                <p>$26.00</p>
            </div>
                <button className='rounded-[43px] text-white bg-branding-success transition-all duration-200 hover:text-green-600 hover:bg-green-500/10 px-4 my-1.5 text-base font-normal leading-[120%] h-[51px]  w-full '>Checkout</button>
            <button className='rounded-[43px] text-white bg-branding-success hover:text-green-600 transition-all duration-200 hover:bg-green-500/10 px-4 my-1.5 text-base font-normal leading-[120%] h-[51px]  w-full '>Go to Cart</button>
        </div>
        </div>
    );
};

export default CartItems;