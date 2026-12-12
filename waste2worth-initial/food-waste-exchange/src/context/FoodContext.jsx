import { createContext, useContext, useState } from "react";

const FoodContext = createContext();

export function useFood() {
  return useContext(FoodContext);
}

export function FoodProvider({ children }) {
  const [foodList, setFoodList] = useState([]);

  const addFood = (foodItem) => {
    setFoodList(prev => [...prev, foodItem]);
  };

  const value = { foodList, addFood };
  return <FoodContext.Provider value={value}>{children}</FoodContext.Provider>;
}
