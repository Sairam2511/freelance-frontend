import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

const STAGES = ["OPEN", "IN_PROGRESS", "COMPLETED"];

export default function ProjectTracking() {
  const { projectId } = useParams();
  const { user } = useAuth();
  const [project, setProject] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const load = () => {
    api.get(`/projects/${projectId}`)
      .then((res) => setProject(res.data))
      .catch((err) => setError(err.response?.data?.error || "Failed to load project"));
  };

  useEffect(load, [projectId]);

  const updateStatus = async (status) => {
    setError(""); setSuccess("");
    try {
      await api.put(`/projects/${projectId}/status`, null, { params: { status } });
      setSuccess(`Project marked as ${status}`);
      load();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to update status");
    }
  };

  if (!project) return <div>{error || "Loading..."}</div>;

  const currentIndex = STAGES.indexOf(project.status);

  return (
    <div>
      <h2>Tracking: {project.title}</h2>
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <div className="card">
        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          {STAGES.map((stage, i) => (
            <div key={stage}
                 className={`status-badge status-${stage}`}
                 style={{ opacity: i <= currentIndex && project.status !== "CANCELLED" ? 1 : 0.35 }}>
              {i + 1}. {stage.replace("_", " ")}
            </div>
          ))}
        </div>

        <p><b>Client:</b> {project.client.name}</p>
        <p><b>Freelancer:</b> {project.freelancer ? project.freelancer.name : "Not yet assigned"}</p>
        <p><b>Budget:</b> ${project.budget}</p>
        <p><b>Deadline:</b> {project.deadline}</p>
        <p><b>Current Status:</b> <span className={`status-badge status-${project.status}`}>{project.status}</span></p>

        {user.role === "FREELANCER" && project.status === "IN_PROGRESS" && (
          <button className="primary" onClick={() => updateStatus("COMPLETED")}>
            Mark as Completed
          </button>
        )}
        {user.role === "CLIENT" && project.status === "OPEN" && (
          <button onClick={() => updateStatus("CANCELLED")}>Cancel Project</button>
        )}
      </div>
    </div>
  );
}
