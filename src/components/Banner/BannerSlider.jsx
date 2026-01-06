import React from 'react';
import { FaArrowRightLong } from 'react-icons/fa6';
import { Link } from 'react-router';

const BannerSlider = () => {
    return (
        <div className='bgBanner lg:max-h-[640px] p-3 lg:p-0'>
            <div className="container gap-8 lg:gap-11 grid lg:grid-cols-2 h-full items-center">
                <div className="bannerimg w-full">
                <img className='object-contain' src="/Images/BannerProduct.png" alt="" />
            </div>
            <div className="bannerCnt">
                <h4 className='text-green-600 text-sm font-medium leading-none tracking-tight'>
                    Welcome to shopery
                </h4>
                <h2 className='pt-[1px] lg:pt-[8px] pb-[1px] lg:pb-[28px] text-zinc-900 text-2xl lg:text-7xl font-semibold leading-[86.40px]'>
                    Fresh & Healthy Organic Food
                </h2>
                <h3 className='text-zinc-900 text-xl lg:text-3xl font-normal'>Sale up to <span className="discount text-amber-500 text-xl lg:text-3xl font-semibold ">30% OFF</span> </h3>
                <p className='lg:pt-[12px] pt-[6px] pb-[16px] lg:pb-[32px] text-zinc-500 text-sm font-normal leading-tight'>Free shipping on all your order. we deliver, you enjoy</p>
                <Link to="/" className="btn">Shop Now <FaArrowRightLong /></Link>
            </div>
            </div>
            
        </div>
    );
};

export default BannerSlider;