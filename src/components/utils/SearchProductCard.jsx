import React from 'react';
import { FaStar } from 'react-icons/fa';
import { Link } from 'react-router';
import { Rating } from 'react-simple-star-rating';

const SearchProductCard = ({product}) => {
    return (
        <div className="productCard">
                <Link to={`/product/${product.id}`} className='grid lg:grid-cols-2 place-items-center justify-center gap-2'>
                <div className="productImg col-span-1">
                    <img className='w-full h-[100px]' src={product?.images[0]} alt="" />
                </div>
                <div className="productDetails col-auto grid items-center">
                    <h4 className='text-lg'>{product.title}</h4>
                    <p className='text-sm col-span-2'>${product.price}</p>
                    <p className='text-sm'>
                        <span className='text-amber-300'><FaStar/></span>
                        ({product.rating})
                    </p>
                </div>
                </Link>
            </div>
    );
};

export default SearchProductCard;