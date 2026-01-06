import React from 'react';
import CounterCard from '../utils/CounterCard';

const Counter = () => {
    return (
        <section id='counter' className='lg:bg-[url(/Images/featBG.png)] bg-[url(/Images/smfeatBG.png)]'>
            <div className="container gap-6 grid lg:grid-cols-4 pt-[80px] pb-[77px]">

                <CounterCard count='30' suffix='+' title='Years of Hard Work'/>
                <CounterCard count='500' suffix='k+' title='Happy Customer'/>
                <CounterCard count='28'  title='Qualified Team Member'/>
                <CounterCard count='750' suffix='k+' title='Monthly Orders'/>
            </div>
        </section>
    );
};

export default Counter;