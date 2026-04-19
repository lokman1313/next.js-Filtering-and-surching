import Image from "next/image";
import Link from "next/link";

const FoodCard = ({food}) => {
    const {dish_name,origin_and_popularity,image_link,id}=food;
    return (
        <div className="card bg-base-100 shadow-sm">
  <figure>
    <Image src={image_link} alt={dish_name} width={200} height={200}></Image>
  </figure>
  <div className="card-body">
    <h2 className="card-title">{dish_name}</h2>
    <p>{origin_and_popularity}</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">Buy Now</button>
      <Link href={`/foods/${id}`}><button className="btn ">Show Deteils</button></Link>
    </div>
  </div>
</div>
    );
};

export default FoodCard;