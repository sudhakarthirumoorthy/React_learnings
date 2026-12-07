import { useState } from "react";

function StudentForm() {

  const [name, setName] = useState("");

  return (
    <>
      <h2>Student Form</h2>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <h3>Hello {name}</h3>
    </>
  );
}

export default StudentForm;