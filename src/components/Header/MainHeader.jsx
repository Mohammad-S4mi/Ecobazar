import React, { useState } from 'react';
import PrimaryMenu from '../utils/PrimaryMenu';
import { Link } from 'react-router';
import { LuPhoneCall } from 'react-icons/lu';
import { CiHeart, CiSearch, CiUser } from 'react-icons/ci';
import { PiShoppingBagLight } from 'react-icons/pi';
import Search from '../utils/Search';
import { RiMenuFold4Fill } from 'react-icons/ri';
import Sidebar from '../utils/Sidebar';
import Cartbar from '../utils/Cartbar';
import CartItems from '../utils/CartItems';

const MainHeader = () => {

    const [showMenus, setShowMenus] = useState(false);
    const toggleMobileMenus = () => {
        setShowMenus(!showMenus);
    }
    const hidemobileMenus = () => {
        setShowMenus(false);
    }

    const [showCart, setShowCart] = useState(false);
    const toggleCartMenus = () => {
        setShowCart(!showCart);
    }
    const hideCartMenus = () => {
        setShowCart(false);
    }
    

    return (
        <nav className='sticky lg:px-5 px-2'>
            <div className="container justify-center items-center grid grid-cols-5 py-5">
                <div className="menus col-span-1 lg:col-span-2">
                    <div className="block lg:hidden">
                        <button className='text-2xl' onClick={
                            toggleMobileMenus
                        }><RiMenuFold4Fill /></button>
                        <Sidebar hideSidebar={hidemobileMenus} showSidebar={showMenus} heading={'Menu'}>
                           <PrimaryMenu/>
                        </Sidebar>
                    </div>
                   <div className='hidden lg:block'><PrimaryMenu/></div>
                </div>

                <div className="logos col-span-3 lg:col-span-1 text-center"><Link to='/'><img src="/public/Images/Logo.png" alt="" /></Link>
                </div>

                <div className="links lg:col-span-2 col-span-1 flex gap-10 items-center justify-end">
                    <a href='#' className='lg:flex gap-3 hidden items-center'>
                        <span><LuPhoneCall /></span>
                        (219) 555-0114
                    </a>

                    <ul className='flex gap-5 text-2xl items-center'>
                        <li className=''><Search/></li>
                        <li className='hidden lg:block'><Link to="#"><CiHeart /></Link></li>
                        <li onClick={toggleCartMenus} className='relative'><Link to="#"><PiShoppingBagLight /><div className="cardCounter absolute rounded-full w-[18px] h-[18px] bg-branding-success-dark top-[-8px] border border-white left-[10px] text-center text-[10px] leading-[18px] text-white">2</div></Link>
                        </li>
                        <Cartbar hideCartbar={hideCartMenus} showCartbar={showCart} heading={'Shopping Cart (2)'}>
                            <CartItems/>
                        </Cartbar>
                        <li className='hidden lg:block'><Link to='/login'><CiUser /></Link></li>
                    </ul>


                </div>
            </div>
        </nav>
    );
};

export default MainHeader;