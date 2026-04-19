
import { use } from "react";

const Posts = ({posts}) => {
    const datas =use(posts);
    console.log(datas)
    return (
        <div>
           {
            datas.map(post => <div key={post.id}>
                <h1>{post.title}</h1>
            </div>
            )
           } 
        </div>
    );
};

export default Posts;