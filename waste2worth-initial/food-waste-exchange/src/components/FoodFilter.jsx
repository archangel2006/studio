const FoodFilter = ({ setFilter }) => {
  return (
    <div className="flex gap-4 mb-6">
      <button onClick={() => setFilter("all")} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
        All
      </button>
      <button onClick={() => setFilter("veg")} className="px-4 py-2 bg-green-300 rounded hover:bg-green-400">
        Veg
      </button>
      <button onClick={() => setFilter("non-veg")} className="px-4 py-2 bg-red-300 rounded hover:bg-red-400">
        Non-Veg
      </button>
    </div>
  );
};

export default FoodFilter;
