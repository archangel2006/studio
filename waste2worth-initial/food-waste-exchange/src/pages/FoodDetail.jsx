import { useParams } from "react-router-dom";
import { useFood } from "../context/FoodContext";

export default function FoodDetail() {
  const { id } = useParams();
  const { foodList } = useFood();
  const food = foodList[id];

  if (!food) return <p className="p-6">Food not found</p>;

  return (
    <div className="p-6 max-w-md mx-auto border rounded shadow">
      <h2 className="text-2xl font-bold mb-2">{food.title}</h2>
      <p>Type: {food.type}</p>
      <p>Quantity: {food.quantity}</p>
      <p>Storage: {food.storage}</p>
      <p>Pickup by: {food.deadline}</p>
      <p>Location: {food.location}</p>
      <p>Tier: {food.tier}</p>
      <button className="mt-4 bg-primary text-white py-2 px-4 rounded">Claim Food</button>
    </div>
  );
}
