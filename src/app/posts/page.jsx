'use client'
import Posts from "@/composents/Posts";
import { Suspense } from "react";


const page =  () => {
    const posts= fetch('https://jsonplaceholder.typicode.com/posts').then(res => res.json());
   
    return (
        <div>
            <h1>this is posts</h1>
            <Suspense fallback={'loding....'}>
                <Posts posts={posts} ></Posts>
            </Suspense>
        </div>
    );
};

export default page;