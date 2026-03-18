import { useState } from "react";

function AddUserForm({ addUser }) {

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
    status: "",
    language: ""
  });

  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!form.name) {
      alert("Name is required");
      return;
    }

    if (!form.email.includes("@")) {
      alert("Enter valid email");
      return;
    }

    if (!form.role) {
      alert("Role is required");
      return;
    }

    addUser(form);

    setForm({
      name: "",
      email: "",
      role: "",
      status: "",
      language: ""
    });

  };

  return (

    <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>

      <h3>Add User</h3>

      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />
      <br />

      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />
      <br />

      <input
        name="role"
        placeholder="Role"
        value={form.role}
        onChange={handleChange}
      />
      <br />

      <input
        name="status"
        placeholder="Status"
        value={form.status}
        onChange={handleChange}
      />
      <br />

      <input
        name="language"
        placeholder="Language"
        value={form.language}
        onChange={handleChange}
      />
      <br /><br />

      <button type="submit">Add User</button>

    </form>

  );

}

export default AddUserForm;