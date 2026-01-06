import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import Rating from '../components/utils/Rating';


const SingleProduct = () => {
    const {id} = useParams();
    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const [product,setProduct] = useState(null);
    useEffect(()=>{
        fetch(`https://dummyjson.com/products/${id}`)
.then(res => res.json())
.then((data)=>setProduct(data));
    },[id])
    return (
        <div>
            <div className="container">
                <div className="grid lg:grid-cols-2 mt-6">
                    <div className="productSlider grid lg:grid-cols-5 grid-cols-4 gap-3">

                        <div className="thumb col-span-1">
                    <Swiper
                            style={
                              {
                                height: '400px',
                              }
                            }
        onSwiper={setThumbsSwiper}
        direction={"vertical"}
        spaceBetween={10}
        slidesPerView={4}
        freeMode={true}
        watchSlidesProgress={true}
        modules={[FreeMode, Thumbs]}
        className="mySwiper"
      >
        {
          product?.images.map((thumb)=>(
        <SwiperSlide key={thumb} className='p-2'>
          <img className='max-w-[70px] rounded-sm opacity-50 block ms-auto' src={thumb} />
        </SwiperSlide>
          ))
        }

                    </Swiper>
                        </div>

                        <div className="main thumb lg:col-span-4 col-span-3">
                    <Swiper
        style={{
          height: '500px',
        }}
        spaceBetween={10}
        thumbs={{ swiper: thumbsSwiper }}
        modules={[FreeMode, Thumbs]}
        className="mySwiper2"
      >
        
        {
          product?.images.map((main)=>(
        <SwiperSlide key={main}>
          <img src={main} />
        </SwiperSlide>
          ))
        }
        
                    </Swiper>
                        </div>

                    </div>



                    <div className="productDetail">
                      <div className="title flex gap-4 items-center">
                        <h2 className='font-semibold text-4xl text-gray-scale-gray-900'>{product?.title}</h2>
                        <h5 className='p-2 bg-bg-stock text-branding-success-dark rounded-sm text-sm'>{product?.stock>=1 ? 'In Stock' : 'Out of Stock'}</h5>
                      </div>
                      <div className="rating mt-3 flex gap-2 items-center">
                      {product?.rating && <Rating count={product?.rating}/>}
                      <p className='text-gray-scale-gray-600 text-sm'>{product?.reviews.length} Reviews</p>
                      <p className='lg:ml-7'><span className='font-medium'>SKU:</span> <span className='text-gray-scale-gray-600'>{product?.sku}</span></p>
                      </div>
                      <div className="price my-5 flex items-center gap-1">
                        <p className=''><del className='font-normal text-[20px] leading-[150%] text-gray-scale-gray-300'>${product?.price}</del> 
                            </p>
                            <p className='text-[24px] font-medium text-branding-success-dark'>
                              ${(product?.price-Math.round(product?.price * (product?.discountPercentage / 100))).toFixed(2) }
                            </p>
                            <p className='lg:ml-3 font-medium text-sm text-branding-error bg-red-100 px-[10px] py-[3px] rounded-[30px]'>{product?.discountPercentage}% Off</p>
                      </div>

                      

                    </div>
                </div>




            </div>


        </div>
    );
};

export default SingleProduct;