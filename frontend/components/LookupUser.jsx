import { useState } from "react";
import axios from "axios";

export default function LookupUser() {
  const [userId, setUserId] = useState("");
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("");

  const handleLookup = async (e) => {
    e.preventDefault();
    setStatus("");
    setUser(null);
    try {
      const res = await axios.get(`http://localhost:5000/api/users/${userId}`);
      setUser(res.data.user);
    } catch {
      setStatus("❌ User not found or invalid ID");
    }
  };

  return (
    <div className="card p-4 shadow-sm">
      <h3 className="mb-3">Lookup User</h3>
      <form onSubmit={handleLookup}>
        <input
          className="form-control mb-3"
          placeholder="Enter MongoDB User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          required
        />
        <button className="btn btn-success">Lookup</button>
      </form>

      {status && <div className="mt-3 alert alert-danger">{status}</div>}

      {user && (
        <div className="mt-4 card p-3">
          <h5>User Details</h5>
          <p>
            <b>Name:</b> {user.name}
          </p>
          <p>
            <b>Email:</b> {user.email}
          </p>
          <p>
            <b>Message:</b> {user.message || "—"}
          </p>
          <p>
            <b>Created:</b> {new Date(user.createdAt).toLocaleString()}
          </p>
        </div>
      )}
    </div>
  );
}
