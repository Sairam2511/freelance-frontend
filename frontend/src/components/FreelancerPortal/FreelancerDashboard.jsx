import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function FreelancerDashboard() {
  const { user } = useAuth();
  return (
    <div>
      <h2>Welcome, {user.name} (Freelancer)</h2>
      <div className="card">
        <h3>Quick Actions</h3>
        <p><Link to="/freelancer/browse">Browse Open Projects</Link></p>
        <p><Link to="/freelancer/my-bids">My Bids</Link></p>
        <p><Link to="/payments/history">Payment History</Link></p>
      </div>
    </div>
  );
}
