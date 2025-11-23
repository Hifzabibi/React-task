import React from "react";

function IfStatement() {
  // If statement in React (outside JSX)
  function Flower1() {
    const x = 5;
    let y = "Rose";
    if (x < 10) {
      y = "Jasmine";
    }

    return <h2>{y}</h2>;
  }

  // Using ternary expression inside JSX
  function Flower2() {
    const x = 5;
    return <h2>{x < 10 ? "Rose" : "Jasmine"}</h2>;
  }

  return (
    <div>
        <h1>Example of If statement</h1>
      <Flower1 />
      <Flower2 />
    </div>
  );
}

export default IfStatement;
