import React, { useState } from 'react';
import { CiSearch } from 'react-icons/ci';
import SearchProductCard from './SearchProductCard';
import { GiTireIronCross } from 'react-icons/gi';
const Search = () => {
    const [search,setSearch] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const handleClose= ()=>{
        setIsOpen(false);
        setSearchResult(null);
        setSearch('');
    };
    const [searchResult, setSearchResult]= useState(null)
    const handleSearch = (e)=> {
        setSearch(e.target.value)
        if(search.length> 3){
            fetch(`https://dummyjson.com/products/search?q=${search}`)
            .then(res => res.json())
            .then(
                (data)=> setSearchResult(data)
            );
        }
    }





    return (
        <>
        <button onClick={()=> setIsOpen(true)} className='grid items-center'><CiSearch /></button>
        <div className={`searchBox p-20 fixed inset-0  bg-white/60 transition-all duration-300 backdrop-blur-lg z-10 ${isOpen ? 'translate-y-[0%] overflow-scroll  opacity-100 visible' : 'translate-y-[100%] opacity-0 invisible '}`}>
        <button onClick={(e)=> handleClose(e)} className='absolute top-10 right-20'><GiTireIronCross /></button>
            <div className="searchArea">
                <input onChange={(e)=> (
                    handleSearch(e)
                )} className='w-full outline-0 border-gray-400 focus:border-branding-success border-b pb-5' type="search" value={search} placeholder='Search...' />



                {search.length > 3 &&(
             <div className="results grid lg:grid-cols-4">
                    {searchResult?.products.length > 0 ?
                    searchResult?.products.map((product)=>(
                        <SearchProductCard product={product} />
                    )):'No Result has been Found !'}
            </div>
                )}





            </div>
        </div>
        
        
        </>
    );
};

export default Search;