import React from 'react';
import CountUp from 'react-countup';
const CounterCard = ({count,suffix,title}) => {
    return (
        <div className="counterCard text-center rounded-lg py-[40px]">
                    <CountUp
                    end={count}
                    suffix={suffix}
                    duration={4}
                    className='font-light text-[56px] leading-[120%] text-branding-success'
                    ></CountUp>

                <p className='font-normal text-lg leading-[150%] text-gray-scale-white'>{title}</p>
                </div>
    );
};

export default CounterCard;