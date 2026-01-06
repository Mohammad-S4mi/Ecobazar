import React from 'react';
import Countdown from 'react-countdown';

const PictureGrid = () => {
    return (
        <section id='picture-grid' className='bg-gray-scale-gray-100 py-10'>
            <div className="container">
                <div className="pg1 flex grid-cols-2 justify-center gap-6 items-center">
                    <div className="pictureGrid1 text-white">
                        <div className="lg:p-10 p-3 lg:py-[87.5px] lg:pl-[40px] lg:pr-[290px] flex flex-col justify-center h-full">
                            <p className='mb-2 text-gray-scale-white text-sm font-medium'>100% Organic</p>
                            <h2 className='text-2xl lg:text-4xl font-semibold leading-[120%] mb-3 lg:mb-5'>Fruit & Vegetable</h2>
                            <p className='text-gray-scale-white mb-3 lg:mb-6 font-normal text-sm leading-[150%]'>Starting at: <span className='bg-branding-warning rounded-[5px] py-1 px-2 font-medium text-base'>$11.99</span></p>
                            <button className='btn'>Shop Now</button>
                        </div>

                    </div>
                    <div className="pictureGrid2 text-white">
                        <div className="lg:p-10 p-3 lg:py-[82px] lg:pl-[40px] lg:pr-[304px] flex flex-col justify-center h-full">
                            <p className='mb-2 text-gray-scale-white text-sm font-medium'>SALE OFF THE WEEK</p>
                            <h2 className='text-2xl lg:text-4xl font-semibold leading-[120%] mb-5'>Sales of the Year</h2>
                            <p className='text-gray-scale-white font-normal text-sm leading-[150%] mb-3 lg:mb-6'>
                                <Countdown className='leading-loose text-white text-base lg:text-xl font-normal' date={Date.now() + 500000000} />
                            </p>
                            <button className='btn'>Shop Now</button>
                        </div>

                    </div>
                </div>
                    
            </div>
        </section>
    );
};

export default PictureGrid;