import React from 'react';
import Banner from '../components/Banner/Banner';
import DetailsCnt from '../components/Banner/DetailsCnt';
import FeatProduct from '../components/Banner/FeatProduct';
import TopCategory from '../components/Banner/TopCategory';
import Store from '../components/Banner/Store';
import Counter from '../components/Banner/Counter';
import PictureGrid from '../components/Banner/PictureGrid';

const Homepage = () => {
    return (
        <>
        <Banner />
        <DetailsCnt/>
        <FeatProduct/>
        <TopCategory/>
        <Store/>
        <Counter/>
        <PictureGrid/>
        </>
    );
};

export default Homepage;