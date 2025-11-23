import React, { useState } from "react";
// import { createRoot } from "react-dom/client";
// import Forms from "../Forms/Forms";

// ✅ Controlled Form Example
// You can control the submit action by adding an event handler in the onSubmit attribute for the <form>
function FormSubmit() {
  const [name, setName] = useState("");

  function handleChange(e) {
    setName(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault(); // Prevent page reload
    alert(`Your name is: ${name}`);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Enter your name:
        <input
          type="text"
          value={name}
          onChange={handleChange}
        />
      </label>
      <input type="submit" value="Submit" />
    </form>
  );
}

// // ✅ Render the component to the DOM
// const root = createRoot(document.getElementById("root"));
// root.render(<myForm />);

export default FormSubmit;