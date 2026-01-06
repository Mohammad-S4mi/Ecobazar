import React from 'react';
import { CiLocationOn } from "react-icons/ci";
import Select from '../utils/Select';


const TopHeader = () => {
    const lanuages = [
        {
            value: 'en', label: 'Eng'
        },
        {
            value: 'bn', label: 'Bn'
        },
        {
            value: 'es', label: 'Sp'
        },

    ]
    const currencies=[
        {
            value: 'usd', label: 'USD'
        },
        {
            value: 'eur', label: 'EUR'
        },
        {
            value: 'gbp', label: 'GBP'
        },
    ]










    return (
        <div className='container bg-gren-gray-scale-50 hidden lg:grid lg:grid-cols-2 py-[13px]'>
            <div className="location flex items-center gap-2 ">
            <span className='text-xl text-gren-gray-scale-700'>
            <CiLocationOn />
            </span>
            <p className='text-xs text-gren-gray-scale-700'>Store Location: Lincoln- 344, Illinois, Chicago, USA</p>
            </div>
            <div className="text-xs text-gren-gray-scale-700 details flex justify-end gap-5">
                <Select options={lanuages} />
                <Select options={currencies} />
            </div>
        </div>
    );
};

export default TopHeader;