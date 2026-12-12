import { useState } from "react";
import { useFood } from "../context/FoodContext";
import InputField from "../components/InputField";

export default function AddFood() {
  const { addFood } = useFood();

  const [title, setTitle] = useState("");
  const [type, setType] = useState("Fresh Cooked");
  const [quantity, setQuantity] = useState("");
  const [storage, setStorage] = useState("");
  const [deadline, setDeadline] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Auto tier
    let tier = "Tier 3";
    if (type === "Fresh Cooked") tier = "Tier 1";
    else if (type === "Bulk Leftover") tier = "Tier 2";

    addFood({ title, type, quantity, storage, deadline, location, tier });
    alert("Food added!");
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Add Food</h2>
      <form onSubmit={handleSubmit}>
        <InputField label="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <div className="mb-4">
          <label className="mb-1 block font-medium">Food Type</label>
          <select value={type} onChange={e=>setType(e.target.value)} className="w-full p-2 border rounded">
            <option>Fresh Cooked</option>
            <option>Bulk Leftover</option>
            <option>Raw Items</option>
            <option>Packaged</option>
            <option>Waste for Composting</option>
          </select>
        </div>
        <InputField label="Quantity/Servings" value={quantity} onChange={e=>setQuantity(e.target.value)} />
        <InputField label="Storage Status" value={storage} onChange={e=>setStorage(e.target.value)} />
        <InputField label="Pickup Deadline" type="datetime-local" value={deadline} onChange={e=>setDeadline(e.target.value)} />
        <InputField label="Location" value={location} onChange={e=>setLocation(e.target.value)} />

        <button type="submit" className="w-full bg-primary text-white py-2 rounded">Add Food</button>
      </form>
    </div>
  );
}
