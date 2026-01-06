import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import Breadcrum from '../components/utils/Breadcrum';
import FeatureCard from '../components/utils/FeatureCard';

const Categories = () => {
    const {name} = useParams();
    const [products, setProduct] = useState(null);
    useEffect(()=>{
        fetch(`https://dummyjson.com/products/category/${name}`)
.then(res => res.json())
.then((data)=>{
    setProduct(data.products);
});
    }
    ,[name]);
    return (
        <div>
            <Breadcrum url ={`/category/${name}`} title = {name} />
            <div className="container">
                            <h1 className='font-semibold mt-4 lg:mt-6 text-[30px] lg:text-[40px] mb-[25px] lg:mb-[40px] leading-[120%] text-gray-scale-gray-900'>Featured Products</h1>
                            <div className=" grid lg:gap-6 gap-3 lg:grid-cols-4 grid-cols-2 md:grid-cols-3">
                                {
                                    products?.map(product=>(<FeatureCard key={product.id} product={product}/>))
                                }
                            </div>
                        </div>
        </div>
    );
};

export default Categories;