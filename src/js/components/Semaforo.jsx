import React, { useState } from 'react';

const Semaforo = () => {
  const [color, setColor] = useState("red");

  const toggleColor = () => {
    if (color === "red") setColor("green");
    else if (color === "green") setColor("yellow");
    else if (color === "yellow") setColor("red");
  };

  return (
    <div className="semaforo-wrapper">
      <div className="traffic-light-pole"></div>
      <div className="traffic-light-body">

        <div 
          className={`light red ${color === "red" ? "glow" : ""}`} 
          onClick={() => setColor("red")}
        ></div>

        <div 
          className={`light yellow ${color === "yellow" ? "glow" : ""}`} 
          onClick={() => setColor("yellow")}
        ></div>

        <div 
          className={`light green ${color === "green" ? "glow" : ""}`} 
          onClick={() => setColor("green")}
        ></div>

      </div>
      <button className="toggle-btn" onClick={toggleColor}>Cambiar Luz</button>
    </div>
  );
};

export default Semaforo;
