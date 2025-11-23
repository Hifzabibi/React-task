import React from "react";

function JsxExpression() {
  //JavaScript expression inside JSX
  function Car1() {
    return (
      <>
        <h1>Example 1: Expression in JSX</h1>
        <h3>My Car</h3>
        <p>It has {2 * 1.16} horsepower</p>
      </>
    );
  }

  // Insert variable in JSX
  function Car2() {
    const hp = 28 * 2.1;
    return (
      <>
        <h3>Example 2: Using Variable</h3>
        <h3>My Car</h3>
        <p>It has {hp} horsepower</p>
      </>
    );
  }

  // Insert function call in JSX
  function kwtohp(kw) {
    return kw * 1.36;
  }

  function Car3() {
    return (
      <>
        <h3>Example 3: Using Function Call</h3>
        <h3>My Car</h3>
        <p>It has {kwtohp(218)} horsepower</p>
      </>
    );
  }

  // Object properties in JSX
  function Car4() {
    const myobj = {
      name: "Honda",
      model: "2003",
      color: "white"
    };
    return (
      <>
        <h3>Example 4: Accessing Object Properties</h3>
        <h4>
          My car is a {myobj.color} {myobj.name} {myobj.model}
        </h4>
      </>
    );
  }


  return (
    <div>
      <Car1 />
      <Car2 />
      <Car3 />
      <Car4 />
    </div>
  );
}

export default JsxExpression;
