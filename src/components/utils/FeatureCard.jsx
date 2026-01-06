import React from 'react';
import { HiOutlineShoppingBag } from 'react-icons/hi';
import { Link } from 'react-router';
import Rating from './Rating';
import { FaRegHeart } from 'react-icons/fa';
import { MdOutlineRemoveRedEye } from 'react-icons/md';


const FeatureCard = ({product}) => {
    return (
        <div className="card group relative border border-gray-scale-gray-100 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 ease-in-out">
                    <div className='FeatThumb relative'>
                        <p className='bg-branding-error top-4 left-4 absolute text-white py-[3px] px-[2px] inline-block rounded-sm '>Save {product.discountPercentage}%</p>
                        <Link to={`/product/${product.id}`}>
                        <img lazy src={product.thumbnail} className='max-w-full mx-auto' alt="" />
                        </Link>
                    </div>
                    <div className="FeatDetails p-4 ">
                        <div>
                            <Link to={`/product/${product.id}`} className='font-normal text-sm leading-[150%] text-gray-scale-gray-700'>{product.title}</Link>
                        <div className=' relative'>
                            <p className='font-medium text-base leading-[150%] text-gray-scale-gray-900'>${(product.price-Math.round(product.price * (product.discountPercentage / 100))).toFixed(2) } <del className='font-normal text-base leading-[150%] text-gray-scale-gray-400'>${product.price}</del>
                            </p>
                            <Rating count={product.rating}/>
                        <Link className='bg-gray-100 absolute right-1 top-1/2 p-2 translate-y-[-50%] rounded-full'><HiOutlineShoppingBag /></Link>
                        </div>
                  
                        </div>
                    </div>
                    <div className="sideicon invisible transition-all ease-in duration-200 group-hover:visible flex group-hover:translate-x-[0%] translate-x-[80%] gap-1.5 absolute top-2 right-2 lg:top-5 lg:right-5 flex-col">
                        <Link to={'#'} className='border-zinc-100 bg-gray-scale-white border rounded-full p-2 text-xs inline-block'><FaRegHeart /></Link>
                        <Link to={'#'} className='border-zinc-100 bg-gray-scale-white border rounded-full p-2 text-xs inline-block'><MdOutlineRemoveRedEye /></Link>
                    </div>
                </div>
    );
};

export default FeatureCard;