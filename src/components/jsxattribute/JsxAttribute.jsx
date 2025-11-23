import React from "react";

function JsxAttribute() {
  // Example 1: className instead of class
  function Function1() {
    return <h1 className="myclass">Example: JSX Attributes</h1>;
  }

  // Example 2: JavaScript as attribute value
  function Function2() {
    const z = "myclass";
    return <h3 className={z}>The attribute value is not wrapped in quotes</h3>;
  }

  // Example 3: camelCase attribute values (event handler)-----
  function Function3() {
    const myfunc = () => {
      alert("Hello World");
    };
    return (
      <div>
        <h2>Example: camelCase attribute values</h2>
        <button onClick={myfunc}>Click me</button>
        <br />
        <br />

        {/* Boolean attributes */}
        <button onClick={myfunc} disabled>
          Disabled Button
        </button>
        <button onClick={myfunc} disabled={true}>
          Disabled True
        </button>
        <button onClick={myfunc} disabled={false}>
          Disabled False
        </button>
      </div>
    );
  }

  // Example 4: style attribute with JavaScript object
  function Model() {
    const mystyles = {
      color: "white",
      fontSize: "20px",
      backgroundColor: "red",
    };

    return (
      <>
        <h3>Example: Style Attribute</h3>
        <h1 style={mystyles}>My Car</h1>
      </>
    );
  }


  return (
    <div>
      <Function1 />
      <Function2 />
      <Function3 />
      <Model />
    </div>
  );
}

export default JsxAttribute;
