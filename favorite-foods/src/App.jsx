
import { useState } from "react";
import "./App.css";

function App() {

  // Favorite foods array
  const favoriteFoods = ["Pizza", "Burger", "Ice Cream"];

  // Message state
  const [message, setMessage] = useState(
    "Select a food that you love!"
  );

  // Button click function
  const showMessage = (food) => {
    setMessage(`I love ${food}!`);
  };

  return (
    <div className="container mt-5">

      <h1 className="text-center mb-4">
        My Favorite Foods
      </h1>

      <div className="card p-4">

        <h3 className="mb-3">Favorite Foods List</h3>

        <ul className="list-group">

          {favoriteFoods.map((food, index) => (
            <li
              key={index}
              className="list-group-item d-flex justify-content-between align-items-center"
            >

              {food}

              <button
                className="btn btn-primary"
                onClick={() => showMessage(food)}
              >
                Love {food}
              </button>

            </li>
          ))}

        </ul>

        <p className="mt-4 text-center">
          {message}
        </p>

      </div>

    </div>
  );
}

export default App;
