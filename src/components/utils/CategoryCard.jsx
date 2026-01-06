import React from 'react';
import { Link } from 'react-router';

const CategoryCard = ({title,url=''}) => {
    return (
        <Link to={url} className="group lg:w-[200px] w-[150px] h-[165px] lg:h-[210px] text-center place-items-center pt-6.5 bg-gray-scale-white inline-block border-gray-200 border hover:border-branding-success-dark rounded-md shadow-md hover:shadow-branding-success-dark hover:shadow-lg transition-all duration-300">
            <img  src="/Images/Vegetable.png" alt="" />
            <h2 className='lg:pt-5 pt-2 pb-1 lg:pb-1.5 font-medium text-sm lg:text-lg leading-[150%] text-branding-success-dark'>{title}</h2>
            <p className='font-normal text-xs lg:text-sm leading-[150%] text-gray-scale-gray-500'>165 Products</p>
        </Link>
    );
};

export default CategoryCard;