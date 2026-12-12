import { useFood } from "../context/FoodContext";
import FoodCard from "../components/FoodCard";

export default function Home() {
  const { foodList } = useFood();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-orange-200 to-orange-300 text-gray-900 space-y-10 p-6">
      {/* Hero Section */}
      <section className="relative h-[400px] bg-[url('/hero.jpg')] bg-cover bg-center flex items-center justify-center">
        <div className="text-center bg-black/40 p-8 rounded-lg">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Turn Surplus Into Hope 🌍
          </h1>
          <p className="mb-6 text-lg md:text-xl">
            Donate food, help the community, feed strays, reduce waste.
          </p>
          <button className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition">
            Donate Food
          </button>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white p-6 rounded-lg shadow space-y-4">
        <h2 className="text-2xl font-bold">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div className="p-4 border rounded-lg hover:shadow-lg transition bg-white">
            <div className="text-4xl mb-2">➕</div>
            <p>Add Food</p>
          </div>
          <div className="p-4 border rounded-lg hover:shadow-lg transition bg-white">
            <div className="text-4xl mb-2">📋</div>
            <p>Browse</p>
          </div>
          <div className="p-4 border rounded-lg hover:shadow-lg transition bg-white">
            <div className="text-4xl mb-2">✅</div>
            <p>Claim</p>
          </div>
          <div className="p-4 border rounded-lg hover:shadow-lg transition bg-white">
            <div className="text-4xl mb-2">🚚</div>
            <p>Pickup</p>
          </div>
        </div>
      </section>

      {/* Available Food Preview */}
      <section className="p-6 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Available Foods</h2>
        {foodList.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {foodList.map((food, idx) => (
              <FoodCard key={idx} food={food} />
            ))}
          </div>
        ) : (
          <p>No foods available at the moment.</p>
        )}
      </section>
    </div>

  );
}
