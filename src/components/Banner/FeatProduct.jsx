import React, { useEffect, useState } from 'react';
import FeatureCard from '../utils/FeatureCard';

const FeatProduct = ({limit=4 }) => {
    const [products,setProducts]= useState([]);

    // Fetching products from an API

    useEffect(() => {
        fetch(`https://dummyjson.com/products?limit=${limit}&skip=60`)
.then(res => res.json())
.then(data=>{
    setProducts(data?.products);
    console.log(data?.products);
});
    }, []);









    return (
        <section id='featuredProducts' className='lg:mt-[80px] mt-[40px] p-2 lg:p-0' >
            <div className="container">
                <h1 className='font-semibold text-[30px] lg:text-[40px] mb-[25px] lg:mb-[40px] leading-[120%] text-gray-scale-gray-900'>Featured Products</h1>
                <div className=" grid lg:gap-6 gap-3 lg:grid-cols-4 grid-cols-2 md:grid-cols-3">
                    {
                        products.map(product=>(<FeatureCard key={product.id} product={product}/>))
                    }
                </div>
            </div>
        </section>
    );
};

export default FeatProduct;