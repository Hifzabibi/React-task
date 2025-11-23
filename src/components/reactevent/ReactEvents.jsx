import React from "react";

// Example 1: Simple Event
function Football1() {
  const shoot = () => {
    alert("⚽ Great Shot!");
  };

  return (
    <div>
      <h2 style={{ color: "red" }}>Example 1: Simple Click Event</h2>
      <button onClick={shoot}>Take the shot!</button>
    </div>
  );
}

// Example 2: Event Object Example
function Football2() {
  const shoot = (a, b) => {
    alert(`Message: ${a}\nEvent Type: ${b.type}`);
  };

  return (
    <div>
      <h2 style={{ color: "blue" }}>Example 2: Using Event Object</h2>
      <button onClick={(event) => shoot("Goal!", event)}>Take the shot!</button>
    </div>
  );
}

// Main Component
function ReactEvents() {
  return (
    <div>
      <Football1 />
      <Football2 />
    </div>
  );
}

export default ReactEvents;
