import { useState } from "react";
import axios from "axios";

export default function InsertUser() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");
    try {
      const res = await axios.post("http://localhost:5000/api/users", form);
      setStatus(`✅ User created with ID: ${res.data.user._id}`);
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("❌ Error creating user");
    }
  };

  return (
    <div className="card p-4 shadow-sm">
      <h3 className="mb-3">Enter User Data</h3>
      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          placeholder="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          className="form-control mb-2"
          placeholder="Email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <textarea
          className="form-control mb-2"
          placeholder="Message"
          name="message"
          value={form.message}
          onChange={handleChange}
        />
        <button className="btn btn-primary">Save</button>
      </form>
      {status && <div className="mt-3 alert alert-info">{status}</div>}
    </div>
  );
}
