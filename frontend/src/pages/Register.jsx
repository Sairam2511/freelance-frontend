import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [form, setForm] = useState({
    name: "", email: "", password: "", role: "CLIENT", skills: "", companyName: "",
  });
  const [error, setError] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const data = await register(form);
      navigate(data.role === "CLIENT" ? "/client" : "/freelancer");
    } catch (err) {
      setError(err.response?.data?.error || "Registration failed");
    }
  };

  return (
    <div className="card" style={{ maxWidth: 440, margin: "40px auto" }}>
      <h2>Create an Account</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input value={form.name} onChange={update("name")} required />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" value={form.email} onChange={update("email")} required />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" value={form.password} onChange={update("password")} required minLength={6} />
        </div>
        <div className="form-group">
          <label>I am a</label>
          <select value={form.role} onChange={update("role")}>
            <option value="CLIENT">Client</option>
            <option value="FREELANCER">Freelancer</option>
          </select>
        </div>
        {form.role === "FREELANCER" && (
          <div className="form-group">
            <label>Skills (comma separated)</label>
            <input value={form.skills} onChange={update("skills")} placeholder="React, Java, MySQL" />
          </div>
        )}
        {form.role === "CLIENT" && (
          <div className="form-group">
            <label>Company Name</label>
            <input value={form.companyName} onChange={update("companyName")} placeholder="Optional" />
          </div>
        )}
        {error && <div className="error">{error}</div>}
        <button className="primary" type="submit">Register</button>
      </form>
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}
