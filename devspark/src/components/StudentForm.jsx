import { useState } from "react";

function StudentForm() {
  const [inputs, setInputs] = useState({
    firstname: "",
    lastname: ""
  });

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setInputs(values => ({
      ...values,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();  

    alert("Form submitted successfully!");
  };

  return (
    <form onSubmit={handleSubmit}>

      <label>First Name:</label>
      <input
        type="text"
        name="firstname"
        value={inputs.firstname}
        onChange={handleChange}
        placeholder="Enter first name"
        required
      />

      <br /><br />

      <label>Last Name:</label>
      <input
        type="text"
        name="lastname"
        value={inputs.lastname}
        onChange={handleChange}
        placeholder="Enter last name"
        required
      />

      <br /><br />

      <button type="submit">Submit</button>

    </form>
  );
}

export default StudentForm;