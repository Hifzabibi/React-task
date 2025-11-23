import React from "react";
  // Import external CSS file
   // Import CSS Module

function StylingCSS() {

  // Inline style object
  const myStyle = {
    color: "white",
    backgroundColor: "DodgerBlue",
    padding: "10px",
    fontFamily: "Sans-Serif",
  };

  return (
    <>
      {/* Inline CSS */}
      <h1 style={{ color: "red" }}>Hello Style!</h1>
      <p>Add a little style using inline CSS!</p>

      {/* Inline style object */}
      <h1 style={myStyle}>This uses a style object</h1>

      {/* CSS Module */}
      <h1 className={styles.bigred}>This is CSS Module Styling!</h1>
    </>
  );
}

export default StylingCSS;
