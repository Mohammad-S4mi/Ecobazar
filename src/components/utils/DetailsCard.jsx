import React from 'react';

const DetailsCard = ({title, description, image}) => {
    return (
        <div className='lg:hover:border-b-3 lg:hover:border-branding-success text-center place-items-center p-5 lg:p-10'>
            <img className='' src={image} alt="" />
            <h2 className='pt-4 pb-2 font-semibold text-lg leading-[150%] text-gray-scale-gray-900'>{title}</h2>
            <p className='font-normal text-sm leading-[150%] text-gray-scale-gray-400'>{description}</p>
        </div>
    );
};

export default DetailsCard;