import { useFood } from "../context/FoodContext";
import FoodCard from "../components/FoodCard";

export default function FoodDashboard() {
  const { foodList } = useFood();

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold">Food Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {foodList.map((food, idx) => <FoodCard key={idx} food={food} />)}
      </div>
    </div>
  );
}
