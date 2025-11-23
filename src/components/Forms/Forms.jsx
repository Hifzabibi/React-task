import React, { useState } from "react";
// import { createRoot } from "react-dom/client";

// ✅ Controlled component example
// Form data is handled by React through state
function Forms() {
  const [name, setName] = useState("");

  function handleChange(e) {
    setName(e.target.value);
  }

  return (
    <form>
      <label>
        Enter your name:
        <input
          type="text"
          value={name}
          onChange={handleChange}
        />
      </label>
      <p>Current value: {name}</p>
    </form>
  );
}

// ✅ Render MyForm component to the root
// const root = createRoot(document.getElementById("root"));
// root.render(<myForm />);

// ✅ Extra component (if needed for export)
// function Forms() {
//   return <div></div>;
// }

export default Forms;
