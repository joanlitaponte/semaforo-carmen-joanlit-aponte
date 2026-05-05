import React, { useState } from "react";

const Home = () => {
  const [color, setColor] = useState("red");

  return (
    <div className="semaforo">

      <div 
        className={`luz rojo ${color === "red" ? "activo" : ""}`}
        onClick={() => setColor("red")}
      ></div>

      <div 
        className={`luz amarillo ${color === "yellow" ? "activo" : ""}`}
        onClick={() => setColor("yellow")}
      ></div>

      <div 
        className={`luz verde ${color === "green" ? "activo" : ""}`}
        onClick={() => setColor("green")}
      ></div>

    </div>
  );
};

export default Home;