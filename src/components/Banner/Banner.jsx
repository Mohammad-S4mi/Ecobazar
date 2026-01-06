import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import BannerSlider from "./BannerSlider";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";


const Banner = () => {
    return (
        <div className="relative lg:pt-11.5 bg-gren-gray-scale-50 p-3">
             <Swiper
        spaceBetween={30}
        slidesPerView={1}
        loop={true}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={{
            enabled: true,
            nextEl: '.nextArr',
            prevEl: '.prevArr',
        }}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        <div className="nextArr">
            <FaArrowRight />

        </div>
        <div className="prevArr">
            <FaArrowLeft  />

        </div>


        <SwiperSlide>
            <BannerSlider />
        </SwiperSlide>
        <SwiperSlide>
            <BannerSlider />
        </SwiperSlide>
        <SwiperSlide>
            <BannerSlider />
        </SwiperSlide>
      </Swiper>
        </div>
    );
};

export default Banner;