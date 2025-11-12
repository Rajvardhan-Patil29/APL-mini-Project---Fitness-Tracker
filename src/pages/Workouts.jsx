import { useState } from "react";
import Navbar from "../components/Navbar";

export default function Workouts() {
  const [workouts, setWorkouts] = useState([
    "Push Ups: 3 sets of 15",
    "Squats: 3 sets of 20",
    "Running: 30 minutes"
  ]);
  const [newWorkout, setNewWorkout] = useState("");

  const addWorkout = () => {
    if (newWorkout.trim()) {
      setWorkouts([...workouts, newWorkout]);
      setNewWorkout("");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h2>Workouts</h2>
        {workouts.map((w, i) => (
          <div className="card" key={i}>{w}</div>
        ))}

        <input 
          type="text" 
          placeholder="Add workout..." 
          value={newWorkout} 
          onChange={(e) => setNewWorkout(e.target.value)} 
          style={{ padding: "10px", width: "70%", marginRight: "10px" }}
        />
        <button onClick={addWorkout}>Add</button>
      </div>
    </>
  );
}
