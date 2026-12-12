export default function FoodCard({ food }) {
  const tierColors = {
    "Tier 1": "bg-green-500",
    "Tier 2": "bg-yellow-400",
    "Tier 3": "bg-orange-600",
  };

  return (
    <div className="border rounded shadow p-4 hover:shadow-lg transition cursor-pointer">
      <h3 className="font-bold text-lg mb-2">{food.title}</h3>
      <span className={`px-2 py-1 text-white rounded ${tierColors[food.tier]}`}>{food.tier}</span>
      <p className="mt-2 text-gray-600">Location: {food.location}</p>
      <p className="text-gray-600">Pickup by: {food.deadline}</p>
    </div>
  );
}
