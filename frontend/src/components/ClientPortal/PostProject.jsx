import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function PostProject() {
  const [form, setForm] = useState({ title: "", description: "", budget: "", deadline: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setSuccess("");
    try {
      await api.post("/projects", form);
      setSuccess("Project posted successfully!");
      setTimeout(() => navigate("/client/projects"), 800);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to post project");
    }
  };

  return (
    <div className="card" style={{ maxWidth: 500 }}>
      <h2>Post a New Project</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input value={form.title} onChange={update("title")} required />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea rows={4} value={form.description} onChange={update("description")} required />
        </div>
        <div className="form-group">
          <label>Budget ($)</label>
          <input type="number" min="1" step="0.01" value={form.budget} onChange={update("budget")} required />
        </div>
        <div className="form-group">
          <label>Deadline</label>
          <input type="date" value={form.deadline} onChange={update("deadline")} required />
        </div>
        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}
        <button className="primary" type="submit">Post Project</button>
      </form>
    </div>
  );
}
