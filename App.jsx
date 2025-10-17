import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [goal, setGoal] = useState("");
  const [breakfast, setBreakfast] = useState("");
  const [lunch, setLunch] = useState("");
  const [dinner, setDinner] = useState("");
  const [snacks, setSnacks] = useState("");

  const [totalCalories, setTotalCalories] = useState(null);
  const [remainingCalories, setRemainingCalories] = useState(null);
  const [message, setMessage] = useState("");

  const handleCalculate = () => {
    // Validate all inputs
    if (!name || !goal || !breakfast || !lunch || !dinner || !snacks) {
      alert("⚠️ Please fill all fields!");
      return;
    }

    const goalNum = Number(goal);
    const breakfastNum = Number(breakfast);
    const lunchNum = Number(lunch);
    const dinnerNum = Number(dinner);
    const snacksNum = Number(snacks);

    if (
      goalNum <= 0 ||
      breakfastNum < 0 ||
      lunchNum < 0 ||
      dinnerNum < 0 ||
      snacksNum < 0
    ) {
      alert("Calories and goal must be positive numbers!");
      return;
    }

    // Calculate totals
    const total = breakfastNum + lunchNum + dinnerNum + snacksNum;
    const remaining = goalNum - total;

    setTotalCalories(total);
    setRemainingCalories(remaining);

    if (remaining < 0) {
      setMessage("You exceeded your daily calorie goal!");
    } else {
      setMessage("You are within your daily goal!");
    }
  };

  return (
    <div className="container">
      <h2 className="title">🍎 Calorie Tracker App</h2>

      <div className="form">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Daily Calorie Goal"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
        />
        <input
          type="number"
          placeholder="Breakfast Calories"
          value={breakfast}
          onChange={(e) => setBreakfast(e.target.value)}
        />
        <input
          type="number"
          placeholder="Lunch Calories"
          value={lunch}
          onChange={(e) => setLunch(e.target.value)}
        />
        <input
          type="number"
          placeholder="Dinner Calories"
          value={dinner}
          onChange={(e) => setDinner(e.target.value)}
        />
        <input
          type="number"
          placeholder="Snacks Calories"
          value={snacks}
          onChange={(e) => setSnacks(e.target.value)}
        />

        <button onClick={handleCalculate}>Calculate Calories</button>
      </div>

      {totalCalories !== null && (
        <div className="result">
          <h3>Results</h3>
          <p>
            <strong>Name:</strong> {name}
          </p>
          <p>
            <strong>Daily Calorie Goal:</strong> {goal}
          </p>
          <p>
            <strong>Total Calories Consumed:</strong> {totalCalories}
          </p>
          <p
            className={
              remainingCalories < 0 ? "warning-text" : "success-text"
            }
          >
            Remaining Calories: {remainingCalories}
          </p>
          <p
            className={
              remainingCalories < 0 ? "warning-text" : "success-text"
            }
          >
            {message}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
