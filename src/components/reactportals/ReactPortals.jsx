import React, { useState } from "react";
import { createPortal } from "react-dom";

// Modal Component using Portal
function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return createPortal(
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
      }}
    >
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "8px",
          minWidth: "300px",
        }}
      >
        {children}
        <button onClick={onClose} style={{ marginTop: "10px" }}>
          Close
        </button>
      </div>
    </div>,
    document.body
  );
}

// Portal Floating Button
function PortalButton({ onClick, children }) {
  return createPortal(
    <button
      onClick={onClick}
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        padding: "10px",
        background: "blue",
        color: "white",
        borderRadius: "6px",
        cursor: "pointer",
      }}
    >
      {children}
    </button>,
    document.body
  );
}

// MAIN COMPONENT
function ReactPortals() {
  const [isOpen, setIsOpen] = useState(false);
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);

  return (
    <div style={{ border: "2px solid black", margin: "20px", padding: "20px" }}>
      <h1>React Portals Demo</h1>

      {/* Modal Example */}
      <button onClick={() => setIsOpen(true)}>Open Modal</button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <h2>Modal Content</h2>
        <p>This modal is rendered using a React Portal.</p>
      </Modal>

      {/* Event Bubbling Counter */}
      <h2>Div Clicked: {count1}</h2>
      <h2>Button Clicked: {count2}</h2>

      <div
        onClick={() => setCount1((c) => c + 1)}
        style={{
          padding: "10px",
          background: "#eee",
          marginTop: "20px",
          cursor: "pointer",
        }}
      >
        Click inside this box to increase the Div count.
      </div>

      <PortalButton onClick={() => setCount2((c) => c + 1)}>
        Floating Button
      </PortalButton>
    </div>
  );
}

export default ReactPortals;
