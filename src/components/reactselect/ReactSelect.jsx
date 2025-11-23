import React, { useState } from "react";

function ReactSelect() {
  const [myCar, setMyCar] = useState("Volvo");

  const handleChange = (event) => {
    setMyCar(event.target.value);
  };

  return (
    <form>
      <label>
        Choose a car: 
        <select value={myCar} onChange={handleChange}>
          <option value="Ford">Ford</option>
          <option value="Volvo">Volvo</option>
          <option value="Fiat">Fiat</option>
        </select>
      </label>
      <p>Selected car: {myCar}</p>
    </form>
  );
}

export default ReactSelect;
