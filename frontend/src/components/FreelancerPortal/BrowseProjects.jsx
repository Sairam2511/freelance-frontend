import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function BrowseProjects() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [bidForms, setBidForms] = useState({});

  const load = () => {
    api.get("/projects/open")
      .then((res) => setProjects(res.data))
      .catch((err) => setError(err.response?.data?.error || "Failed to load projects"));
  };

  useEffect(load, []);

  const updateBidField = (projectId, field, value) => {
    setBidForms({
      ...bidForms,
      [projectId]: { ...bidForms[projectId], [field]: value },
    });
  };

  const submitBid = async (projectId) => {
    setError(""); setSuccess("");
    const form = bidForms[projectId] || {};
    try {
      await api.post("/bids", {
        projectId,
        amount: form.amount,
        deliveryDays: form.deliveryDays,
        message: form.message || "",
      });
      setSuccess("Bid placed successfully!");
      load();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to place bid");
    }
  };

  return (
    <div>
      <h2>Open Projects</h2>
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}
      {projects.length === 0 && <p>No open projects right now.</p>}
      {projects.map((p) => (
        <div className="card" key={p.id}>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <p><b>Budget:</b> ${p.budget} &nbsp; <b>Deadline:</b> {p.deadline}</p>

          <div className="form-group">
            <label>Your Bid Amount ($)</label>
            <input type="number" min="1" step="0.01"
              onChange={(e) => updateBidField(p.id, "amount", e.target.value)} />
          </div>
          <div className="form-group">
            <label>Delivery Time (days)</label>
            <input type="number" min="1"
              onChange={(e) => updateBidField(p.id, "deliveryDays", e.target.value)} />
          </div>
          <div className="form-group">
            <label>Message to Client</label>
            <textarea rows={2}
              onChange={(e) => updateBidField(p.id, "message", e.target.value)} />
          </div>
          <button className="primary" onClick={() => submitBid(p.id)}>Place Bid</button>
        </div>
      ))}
    </div>
  );
}
