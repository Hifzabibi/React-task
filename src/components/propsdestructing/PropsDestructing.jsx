import React from "react";

//Simple destructuring
function CarSimple({ color }) {
  return (
    <h2>My car color is {color}!</h2>
  );
}

//Example 2: Destructuring with rest operator
function CarRest({ color, brand, ...rest }) {
  return (
    <h2> My {brand} {rest.model} is {color} and from {rest.year}!</h2>
  );
}

//Main component
function PropsDestructing() {
  return (
    <div>
      <CarSimple color="red" />
      <CarRest brand="Ford" model="Mustang" color="blue" year={1969} />
    </div>
  );
}

export default PropsDestructing;
