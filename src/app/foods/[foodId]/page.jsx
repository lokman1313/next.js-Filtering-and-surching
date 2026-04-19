import Image from "next/image";
import Link from "next/link";


const page = async ({params}) => {
    const {foodId}= await params;
    const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods/${foodId}`);
    const datas= await res.json();
    const foods=datas.data;
   
    console.log(foods)
    return (
        <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row gap-9 ">
    <Image src={foods.image_link} alt={foods.id} width={300} height={300}></Image>
    <div className="space-y-4">
      <h1 className="text-5xl font-bold">{foods.dish_name}</h1>
      <p className="py-6 text-gray-500 ">
        {foods.origin_and_popularity}
      </p>
      <p className="text-xl">Cooking Prosess:</p>
      <ol className="list-decimal">
        {foods.cooking_steps.map((step,index)=> <li key={index}>{step}</li> )}
      </ol>
      <Link href='/foods'><button className="btn btn-primary">Go Back</button></Link>
      
    </div>
  </div>
</div>
    );
};

export default page;