// Sidebar.jsx
import React from 'react';
import { RxCross2 } from 'react-icons/rx';

const Sidebar = ({heading , children, showSidebar,hideSidebar}) => {
    return (
        <div 
        onClick={(e)=>{
            if (e.target === e.currentTarget) {
                hideSidebar();
            }
        }} className={`fixed inset-0 bg-gray-500/50 backdrop-blur-xs z-10` + (showSidebar ? ' opacity-100 visible' : 'opacity-0 invisible')}> {/* Changed z-[999] to z-[10000] */}
            <div 
        className={`sidebarCnt max-w-[75%] p-3 h-full bg-white w-full transition-all duration-200 absolute left-0 ${
          showSidebar ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'
        }`}
      >
                {heading && <div className='text-xl border-b border-gray-400 text-center py-5 flex justify-between items-center'>
                    <div className="heading text-branding-success font-bold leading-tight">{heading}</div>
                    <button onClick={hideSidebar} className='text-xl text-gray-scale-gray-500 flex justify-center hover:text-red-500 transition-all duration-300 items-center'><RxCross2/> Close</button>
                    </div>}
            <div className="sidebarBody p-2 overflow-y-auto h-[calc(100%-60px)]">
                {children}
            </div>
            </div>

        </div>
    );
};

export default Sidebar;