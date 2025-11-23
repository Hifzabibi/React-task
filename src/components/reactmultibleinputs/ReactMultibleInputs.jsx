


import React, { useState } from "react";
// import { createRoot } from "react-dom/client";


// multiple controlled input fields in a form, you can manage their state either by
//  //. Using a separate useState call for each input.
//  //Using a single useState call with an object to hold all form field values. 
// // we access the input fields in the event handler using the e.target.name and e.target.value syntax.

function ReactMultibleInputs() {
  const [inputs, setInputs] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs((values) => ({ ...values, [name]: value }));
  };

  return (
    <form>
      <label>
        First name:
        <input
          type="text"
          name="firstname"
          value={inputs.firstname || ""}
          onChange={handleChange}
        />
      </label>

      <label>
        Last name:
        <input
          type="text"
          name="lastname"
          value={inputs.lastname || ""}
          onChange={handleChange}
        />
      </label>

      <p>
        Current values: {inputs.firstname} {inputs.lastname}
      </p>
    </form>
  );
}

// const root = createRoot(document.getElementById("root"));
// root.render(<MyForm />);

export default ReactMultibleInputs;
