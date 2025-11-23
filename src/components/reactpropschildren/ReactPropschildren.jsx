import React from "react";

// Example of using props.children
// 'props.children' allows you to pass JSX content between opening and closing tags

// Child component 1
function Son(props) {
  return (
    <div style={{ background: "lightgreen", padding: "10px", margin: "10px" }}>
      <h2>Son</h2>

      {/* This will render whatever content is passed from the parent */}
      <div>{props.children}</div>
    </div>
  );
}

// Child component 2
function Daughter(props) {
  return (
    <div style={{ background: "lightblue", padding: "10px", margin: "10px" }}>
      <h2>Daughter</h2>

      {/* props.children renders inner content */}
      <div>{props.children}</div>
    </div>
  );
}

// Parent component passes custom content to children
function Parent() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>My Two Children</h1>

      {/* Anything between <Son> ... </Son> becomes props.children */}
      <Son>
        <p style={{ color: "darkgreen" }}>
          This content was written inside Parent, but displayed inside the Son component.
        </p>
      </Son>

      {/* Same behavior for Daughter */}
      <Daughter>
        <p style={{ color: "darkblue" }}>
          This content was written inside Parent, but displayed inside the Daughter component.
        </p>
      </Daughter>
    </div>
  );
}

// Export main component (no createRoot here)
function ReactPropsChildren() {
  return (
    <div>
      <Parent />
    </div>
  );
}

export default ReactPropsChildren;
