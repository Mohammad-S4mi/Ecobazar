import React from 'react';
import { BiRightArrowAlt } from "react-icons/bi";
import { Link } from 'react-router';


const Breadcrum = ({url,title}) => {
    return (
        <div className="breadcrum bg-[url('/public/Images/Breadcrumbs.png')] py-[48px] ">
            <div className="container text-white flex gap-2 items-center">
                <Link to='/' >Home</Link>
                <BiRightArrowAlt />
                <Link to={url} className='text-branding-success capitalize'>{title}</Link>


            </div>
        </div>
    );
};

export default Breadcrum;