"use client";
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import React, { useState } from 'react';

const Searching = () => {

    const [searchInt,setSearchInt]=useState("");
    const searchParams = useSearchParams()
    const usePath=usePathname();
    const router= useRouter();
    console.log(searchParams)
    const handelSearch=()=>{
        const params = new URLSearchParams(searchParams)
        if(searchInt){
            params.set("search",searchInt)
        }
        else{
            params.delete("search")
        }
        router.push(`${usePath}?${params.toString()}`)
        console.log(params)
        console.log(searchInt)
    }
    return (
        <div className="join">
  <div>
    <label className="input validator join-item">
      <input 
      type="text"
      onChange={(e)=>setSearchInt(e.target.value)}
     value={searchInt}
       placeholder="Search hear" />
    </label>
    <div className="validator-hint hidden">Enter valid email address</div>
  </div>
  <button className="btn btn-neutral join-item" onClick={handelSearch}>Search</button>
</div>
    );
};

export default Searching;