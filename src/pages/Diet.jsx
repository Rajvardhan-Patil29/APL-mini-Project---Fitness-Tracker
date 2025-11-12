import { useState } from "react";
import Navbar from "../components/Navbar";

export default function Diet() {
  const [meals, setMeals] = useState([
    "Breakfast: Oatmeal & Fruits",
    "Lunch: Grilled Chicken & Veggies",
    "Dinner: Fish & Salad"
  ]);
  const [newMeal, setNewMeal] = useState("");

  const addMeal = () => {
    if (newMeal.trim()) {
      setMeals([...meals, newMeal]);
      setNewMeal("");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h2>Diet Plan</h2>
        {meals.map((meal, i) => (
          <div className="card" key={i}>{meal}</div>
        ))}

        <input 
          type="text" 
          placeholder="Add meal..." 
          value={newMeal} 
          onChange={(e) => setNewMeal(e.target.value)} 
          style={{ padding: "10px", width: "70%", marginRight: "10px" }}
        />
        <button onClick={addMeal}>Add</button>
      </div>
    </>
  );
}
