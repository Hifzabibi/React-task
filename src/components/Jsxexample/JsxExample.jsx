import React from "react";

function JsxExample() {
  // Example 1: JSX element use 
  const myElement1 = <h2>Hello, JSX!</h2>;

  // Don't use JSX
  const myElement2 = React.createElement('h2', {}, 'I do not use JSX!');

  // Expression use in JSX
  const myElement3 = <h2>React is {3 + 2} times better with JSX</h2>;

  // Inserting a large block of elements
  const myElement4 = (
    <ul>
      <li>Apples</li>
      <li>Bananas</li>
      <li>Cherries</li>
    </ul>
  );

  // Fragment to wrap different lines
  const myElement5 = (
    <>
      <p>I am a paragraph.</p>
      <p>I am a paragraph too.</p>
    </>
  );

  // Use attribute className
  const myElement6 = <h4 className="myclass">Hello World</h4>;

  return (
    <div>
      {myElement1}
      {myElement2}
      {myElement3}
      {myElement4}
      {myElement5}
      {myElement6}
    </div>
  );
}

export default JsxExample;
