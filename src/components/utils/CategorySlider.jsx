import React from 'react';
import {  Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import CategoryCard from './CategoryCard';
import { useSelector } from 'react-redux';
import { FaArrowRight } from 'react-icons/fa6';
import { FaArrowLeft } from 'react-icons/fa6';

const CategorySlider = () => {

    const category = useSelector(state=> state.category)
    

    return (
        <div className='relative'>
            <Swiper
            className="categorySlider lg:!px-5 grid items-center justify-center place-items-center"
        breakpoints={{
            320: {slidesPerView: 2, spaceBetween: 10 },
            640: { slidesPerView: 2, spaceBetween: 20 },
            768: { slidesPerView: 3, spaceBetween: 24 },
            1024: { slidesPerView: 4, spaceBetween: 24 },
            1280: { slidesPerView: 5, spaceBetween: 24 },
        }}
        loop={true}
        navigation={
            {enabled: true,
            nextEl: '.nextArrCategory',
            prevEl: '.prevArrCategory',}
        }
        modules={[ Navigation]}
      >
        
        {
          category?.map((item, index) => (
            <SwiperSlide key={index}><CategoryCard url={item.slug} title={item.name}/></SwiperSlide>
          ))
        }
        
        
      </Swiper>
        <div className="nextArrCategory lg:visible invisible">
          <FaArrowRight />
        </div>
        <div className="prevArrCategory lg:visible invisible">
          <FaArrowLeft />
        </div>
        </div>
    );
};

export default CategorySlider;