"use client"
import React from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

const Category = () => {
    const searchParams = useSearchParams()
        const usePath=usePathname();
        const router= useRouter();
        const handleCategory=(category)=>{
            const params = new URLSearchParams(searchParams)
        if(category){
            params.set("category",category)
        }
        else{
            params.delete("category")
        }
        router.push(`${usePath}?${params.toString()}`)
        }
    return (
        <div className='mx-2 space-x-2'>
            <label htmlFor="category-filter">
                Filter- 
            </label>
            <select className='p-2 bg-gray-600' onChange={(e)=>handleCategory(e.target.value)} id="category-filter">
                <option value="">All</option>
                <option value="dish">Dish</option>
                <option value="burger">Burger</option>
                <option value="beverage">Beverage</option>
            </select>
        </div>
    );
};

export default Category;