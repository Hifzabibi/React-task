import React from "react";

// Example 1: Rendering a simple list
// In React, lists are rendered using the map() function.
function CarList1() {
  const cars = ["Ford", "BMW", "Audi"];
  return (
    <div style={{ marginBottom: "20px" }}>
      <h2 style={{ color: "red" }}>Example 1: Basic List</h2>
      <ul>
        {cars.map((car) => (
          <li>I am a {car}</li>
        ))}
      </ul>
    </div>
  );
}

// Example 2: Using unique 'key' props
// Keys help React identify which items have changed, added, or removed.
// This improves performance and avoids re-rendering the entire list.
function CarList2() {
  const cars = [
    { id: 1001, brand: "Ford" },
    { id: 1002, brand: "BMW" },
    { id: 1003, brand: "Audi" },
  ];

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2 style={{ color: "blue" }}>Example 2: List with Unique Keys</h2>
      <ul>
        {cars.map((car) => (
          <li key={car.id}>I am a {car.brand}</li>
        ))}
      </ul>
    </div>
  );
}

// Example 3: Using array index as key (when no id is available)
// This method should only be used if the list is static and items never change.
function CarList3() {
  const cars = ["Ford", "BMW", "Audi"];
  return (
    <div>
      <h2 style={{ color: "green" }}>Example 3: Using Array Index as Key</h2>
      <ul>
        {cars.map((car, index) => (
          <li key={index}>I am a {car}</li>
        ))}
      </ul>
    </div>
  );
}

// Main Component that displays all list examples
function ReactList() {
  return (
    <div>
      <h1>React Lists & Keys Examples</h1>
      <CarList1 />
      <CarList2 />
      <CarList3 />
    </div>
  );
}

export default ReactList;
