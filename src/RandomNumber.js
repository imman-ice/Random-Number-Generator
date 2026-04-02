import React, { useState } from "react";
import "./RandomNumber.css";

function RandomNumber() {
  const [number, setNumber] = useState(null);

  const generateRandomNumber = () => {
    const random = Math.floor(Math.random() * 100) + 1; // 1 to 100
    setNumber(random);
  };

  return (
    <div className="random-container">
      <h1 className="random-heading">Random Number Generator</h1>

      {number === null ? (
        <p className="random-message">No number generated yet</p>
      ) : (
        <h2 className="random-number">{number}</h2>
      )}

      <button className="random-btn" onClick={generateRandomNumber}>
        Generate Random Number
      </button>
    </div>
  );
}

export default RandomNumber;