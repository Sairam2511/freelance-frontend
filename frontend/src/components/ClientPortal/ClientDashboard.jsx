import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function ClientDashboard() {
  const { user } = useAuth();
  return (
    <div>
      <h2>Welcome, {user.name} (Client)</h2>
      <div className="card">
        <h3>Quick Actions</h3>
        <p><Link to="/client/post-project">+ Post a New Project</Link></p>
        <p><Link to="/client/projects">View My Projects</Link></p>
        <p><Link to="/payments/history">Payment History</Link></p>
      </div>
    </div>
  );
}
