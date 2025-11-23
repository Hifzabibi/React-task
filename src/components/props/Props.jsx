import React from "react";

// Car component using object props
function CarObject(props) {
  return (
    <>
      <h2>My {props.carinfo.name} {props.carinfo.model}!</h2>
      <p>It is {props.carinfo.color} and it is from {props.carinfo.year}!</p>
    </>
  );
}

// Object for props
const carInfoObject = {
  name: "Ford",
  model: "Mustang",
  color: "red",
  year: 1969
};

//  Car component using array props
function CarArray(props) {
  return (
    <h2>My car is a {props.carinfo[0]} {props.carinfo[1]}!</h2>
  );
}

// Array for props
const carInfoArray = ["Ford", "Mustang"];

// Main component
function Props() {
  return (
    <div>
      <CarObject carinfo={carInfoObject} />
      <CarArray carinfo={carInfoArray} />
    </div>
  );
}

export default Props;
