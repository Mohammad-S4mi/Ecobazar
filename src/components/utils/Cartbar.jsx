// Cartbar.jsx
import React from 'react';
import { RxCross2 } from 'react-icons/rx';

const Cartbar = ({heading , children, showCartbar,hideCartbar}) => {
    return (
        <div 
        onClick={(e)=>{
            if (e.target === e.currentTarget) {
                hideCartbar();
            }
        }} className={`fixed inset-0 bg-gray-500/50 backdrop-blur-xs` + (showCartbar ? ' opacity-100 visible' : 'opacity-0 invisible')}> {/* Changed z-[999] to z-[10000] */}
            <div 
        className={`CartCnt max-w-[75%] lg:max-w-[30%] p-3 h-full bg-white w-full transition-all duration-200 right-0 absolute ${
          showCartbar ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
        }`}
      >
                {heading && <div className='text-xl text-center py-5 flex justify-between items-center'>
                    <div className="heading text-branding-success font-bold leading-tight">{heading}</div>
                    <button onClick={hideCartbar} className='text-2xl text-gray-scale-gray-500 flex justify-center hover:text-red-500 transition-all duration-300 items-center'><RxCross2/> </button>
                    </div>}
            <div className="CartBody p-2 overflow-y-auto h-[calc(100%-60px)]">
                {children}
            </div>
            </div>

        </div>
    );
};

export default Cartbar;