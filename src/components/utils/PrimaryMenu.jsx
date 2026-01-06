import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { NavLink } from 'react-router';
import { setProductCategory } from '../../features/categorySlice';


const PrimaryMenu = () => {
    const [menus, setMenus] =useState([
        {
            id:'1', name: 'Home', path: '/' ,
        },
        {
            id:'2', name: 'Shop', path: '/shop' , subMenus: null
        },
        {
            id:'3', name: 'Pages', path: '/pages' ,
        },
        {
            id:'4', name: 'Blog', path: '/blog' ,
        },
        {
            id:'5', name: 'About Us', path: '/aboutus' ,
        },
    ]);

    const dispach = useDispatch();

    useEffect(()=>{
        fetch('https://dummyjson.com/products/categories')
            .then(res => res.json())
            .then(res=>{
                const newMenus = [...menus];
                newMenus[1].subMenus= res;
                setMenus(newMenus);
                dispach(setProductCategory (res)); 
                // console.log(res);
            }
            );
    },[])










    return (
        <ul  className='primaryMenu lg:flex inline-block gap-6.5 '>
            {
                menus.map((item)=>
                       ( <li key={item.id} className='relative group'>
                            <NavLink className='lg:font-medium font-semibold inline-block py-4 lg:py-0 text-lg lg:text-sm text-gray-scale-gray-500 hover:text-gray-scale-gray-900' to={item.path}>
                                {item.name}
                            </NavLink>
                            
                            {
                                item.subMenus && (<ul className='absolute opacity-0 invisible group-hover:opacity-100  group-hover:visible transition-all duration-200 group-hover:mt-0 mt-4 bg-gray-scale-gray-100 z-100 px-2 py-4 min-w-[250px] space-y-2 border border-gray-800'>
                                    {
                                        item.subMenus.map((menu,index)=>
                                        (<li key={index}>
                                        <NavLink to={`/category/${menu.slug}`} className='hover:text-branding-success mx-3 hover:pl-0.5  transition-all duration-200'>{menu.name}</NavLink>
                                    </li>
                                    
                                        ))
                                    }
                                
                                </ul>)
                            }

                            
                        </li>)
                )
            }
                    </ul>
    );
};

export default PrimaryMenu;