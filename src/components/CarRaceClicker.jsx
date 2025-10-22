// src/components/CarRaceClicker.jsx
import React, { useState } from "react";

export default function CarRaceClicker() {
  const [leftPos, setLeftPos] = useState(0);
  const [rightPos, setRightPos] = useState(0);
  const [winner, setWinner] = useState(null);

  const finishLine = 300; // adjust based on your UI width

  const moveLeftCar = () => {
    if (!winner) {
      const newPos = leftPos + 20;
      setLeftPos(newPos);
      if (newPos >= finishLine) setWinner("Left Car 🚗");
    }
  };

  const moveRightCar = () => {
    if (!winner) {
      const newPos = rightPos + 20;
      setRightPos(newPos);
      if (newPos >= finishLine) setWinner("Right Car 🚙");
    }
  };

  const resetRace = () => {
    setLeftPos(0);
    setRightPos(0);
    setWinner(null);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h1>🏁 Car Race Clicker</h1>

      {/* Track */}
      <div
        style={{
          position: "relative",
          width: "400px",
          height: "120px",
          margin: "20px auto",
          border: "2px solid black",
          background: "#f1f1f1",
        }}
      >
        {/* Left Car */}
        <div
          style={{
            position: "absolute",
            top: "20px",
            left: `${leftPos}px`,
            transition: "left 0.2s",
          }}
        >
          🚗
        </div>

        {/* Right Car */}
        <div
          style={{
            position: "absolute",
            top: "70px",
            left: `${rightPos}px`,
            transition: "left 0.2s",
          }}
        >
          🚙
        </div>

        {/* Finish line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: `${finishLine}px`,
            width: "5px",
            height: "100%",
            background: "red",
          }}
        />
      </div>

      {/* Buttons */}
      <div style={{ marginTop: "20px" }}>
        <button onClick={moveLeftCar} disabled={!!winner} style={{ margin: "5px" }}>
          Move Left Car 🚗
        </button>
        <button onClick={moveRightCar} disabled={!!winner} style={{ margin: "5px" }}>
          Move Right Car 🚙
        </button>
        <button onClick={resetRace} style={{ margin: "5px" }}>
          Reset Race 🔄
        </button>
      </div>

      {/* Winner */}
      {winner && <h2 style={{ marginTop: "20px", color: "green" }}>{winner} Wins!</h2>}
    </div>
  );
}
