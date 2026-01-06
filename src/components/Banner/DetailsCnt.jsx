import React from 'react';
import DetailsCard from '../utils/DetailsCard';

const DetailsCnt = () => {
    return (
        <div className='container p-3 grid lg:grid-cols-4 gap-4 border-b border-gray-200'>
            <DetailsCard title={'Free Shipping'} description={'Free shipping with discount'} image={'/public/Images/freeShipping.png'}/>
            <DetailsCard title={'Great Support 24/7'} description={'Instant access to Contact'} image={'/public/Images/support.png'}/>
            <DetailsCard title={'100% Secure Payment'} description={'We ensure your money is save'} image={'/public/Images/payment.png'}/>
            <DetailsCard title={'Money-Back Guarantee'} description={'30 days money-back'} image={'/public/Images/moneyback.png'}/>
        </div>
    );
};

export default DetailsCnt;