import React from 'react';
import CategorySlider from '../utils/CategorySlider';

const TopCategory = () => {
    return (
        <section id='topCategory' className='bg-gray-scale-gray-50 px-3 lg:px-0 py-[60px] lg:py-[80px]'>
            <div className="container">
                <h1 className='font-semibold text-[30px] lg:text-[40px] mb-[25px] lg:mb-[40px] leading-[120%] text-gray-scale-gray-900'>Shop by Top Categories</h1>
                <CategorySlider/>
            </div>
            
        </section>
    );
};

export default TopCategory;