import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

export default function MyProjects() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/projects/my")
      .then((res) => setProjects(res.data))
      .catch((err) => setError(err.response?.data?.error || "Failed to load projects"));
  }, []);

  return (
    <div>
      <h2>My Posted Projects</h2>
      {error && <div className="error">{error}</div>}
      {projects.length === 0 && <p>No projects yet. <Link to="/client/post-project">Post one now.</Link></p>}
      {projects.map((p) => (
        <div className="card" key={p.id}>
          <h3>{p.title} <span className={`status-badge status-${p.status}`}>{p.status}</span></h3>
          <p>{p.description}</p>
          <p><b>Budget:</b> ${p.budget} &nbsp; <b>Deadline:</b> {p.deadline}</p>
          {p.freelancer && <p><b>Assigned Freelancer:</b> {p.freelancer.name}</p>}
          <div style={{ display: "flex", gap: 12 }}>
            <Link to={`/projects/${p.id}/bids`}>View Bids</Link>
            <Link to={`/projects/${p.id}/tracking`}>Track Progress</Link>
            {p.status === "IN_PROGRESS" && <Link to={`/client/payments/${p.id}`}>Make Payment</Link>}
          </div>
        </div>
      ))}
    </div>
  );
}
