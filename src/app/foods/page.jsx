import FoodCard from "@/composents/FoodCard";
import Category from "@/composents/food/Category";
import Searching from "@/composents/food/Searching";

const getFood=async(category="",search="")=>{
const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods?category=${category}&search=${search}`);
    const datas= await res.json();
    return datas.data;
}

const page = async ({searchParams}) => {
    const sp= await searchParams;
    const foods= await getFood(sp.category,sp.search);
    console.log(foods)
    
    return (
        <div>
            <div className="flex justify-center items-center gap-3 mb-5">
                <Searching></Searching>
                <Category></Category>
            </div>
            <div className="grid grid-cols-3 gap-3"> 
                
                {
                    foods.length === 0 ? (<div> <h1>no data found</h1></div>):
                    (foods.map(food => <FoodCard key={food.id} food={food}></FoodCard>) )
                }
            </div>
        </div>
    );
};

export default page;