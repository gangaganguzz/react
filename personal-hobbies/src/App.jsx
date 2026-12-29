
import { useState } from "react";
import "./App.css";

function App() {

  // Personal information
  const name = "Ganga";
  const age = 21;
  const isStudent = true;

  // Hobbies array
  const favoriteHobbies = ["Reading", "Music", "Coding"];

  // Heading background color
  const headingColor = "lightblue";

  // State for message
  const [message, setMessage] = useState(
    "Click the button to see my enthusiasm!"
  );

  // For loop
  let hobbyList = [];

  for (let i = 0; i < favoriteHobbies.length; i++) {
    hobbyList.push(
      <li key={i}>{favoriteHobbies[i]}</li>
    );
  }

  // Button click function
  const showEnthusiasm = () => {
    setMessage("Hello from React! I love my hobbies!");

    document.getElementById("mainHeading").style.backgroundColor =
      headingColor;
  };

  return (
    <div className="container mt-5">

      <h1 id="mainHeading" className="text-center mb-4">
        Personal Information & Hobbies
      </h1>

      {/* Personal Information Card */}
      <div className="card p-3 mb-4">
        <div className="card-body">
          <h3 className="card-title">Personal Information</h3>

          <p>Name: {name}</p>
          <p>Age: {age}</p>
          <p>Student: {String(isStudent)}</p>
        </div>
      </div>

      {/* Hobbies using for loop */}
      <div className="mb-4">
        <h3>Hobbies using For Loop</h3>
        <ul>
          {hobbyList}
        </ul>
      </div>

      {/* Hobbies using map() */}
      <div className="mb-4">
        <h3>Hobbies using Map()</h3>

        <ul>
          {favoriteHobbies.map((hobby, index) => (
            <li key={index}>{hobby}</li>
          ))}
        </ul>
      </div>

      {/* Interactive Button */}
      <button
        className="btn btn-primary"
        onClick={showEnthusiasm}
      >
        Show Enthusiasm
      </button>

      <p className="mt-3">{message}</p>

    </div>
  );
}

export default App;
