'use client'
import { useState } from "react";


const Header = () => {
    const [count,setCount]=useState(0);
    return (
        <div>
            <h1>My Awsome Header</h1>
            <h2>The Count is : {count}</h2>
            <button onClick={()=> setCount(count+1)}>Incriment</button>
        </div>
    );
};

export default Header;