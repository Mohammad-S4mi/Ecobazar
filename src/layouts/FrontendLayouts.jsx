import React from 'react';
import { Outlet } from 'react-router';
import TopHeader from '../components/Header/TopHeader';
import MainHeader from '../components/Header/MainHeader';
import Footer from '../components/Footer/Footer';

const FrontendLayouts = () => {
    return (
        <>
         <header className='relative inset-0 z-[10]'>
            <TopHeader/>
            <MainHeader/>
        </header>   
         <main className='relative z-0'>
            <Outlet/>
         </main>
         <footer>
            <Footer/>
         </footer>
        </>
    );
};

export default FrontendLayouts;