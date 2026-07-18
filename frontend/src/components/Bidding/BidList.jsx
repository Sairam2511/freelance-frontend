import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

export default function BidList() {
  const { projectId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [bids, setBids] = useState([]);
  const [error, setError] = useState("");

  const load = () => {
    api.get(`/bids/project/${projectId}`)
      .then((res) => setBids(res.data))
      .catch((err) => setError(err.response?.data?.error || "Failed to load bids"));
  };

  useEffect(load, [projectId]);

  const acceptBid = async (bidId) => {
    try {
      await api.put(`/bids/${bidId}/accept`);
      load();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to accept bid");
    }
  };

  const rejectBid = async (bidId) => {
    try {
      await api.put(`/bids/${bidId}/reject`);
      load();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to reject bid");
    }
  };

  return (
    <div>
      <h2>Bids for this Project</h2>
      {error && <div className="error">{error}</div>}
      <table>
        <thead>
          <tr>
            <th>Freelancer</th><th>Amount</th><th>Delivery</th><th>Message</th><th>Status</th>
            {user.role === "CLIENT" && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {bids.map((b) => (
            <tr key={b.id}>
              <td>{b.freelancer.name}</td>
              <td>${b.amount}</td>
              <td>{b.deliveryDays} days</td>
              <td>{b.message}</td>
              <td><span className={`status-badge status-${b.status}`}>{b.status}</span></td>
              {user.role === "CLIENT" && (
                <td>
                  {b.status === "PENDING" && (
                    <>
                      <button className="primary" onClick={() => acceptBid(b.id)}>Accept</button>{" "}
                      <button onClick={() => rejectBid(b.id)}>Reject</button>
                    </>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <button onClick={() => navigate(-1)} style={{ marginTop: 12 }}>Back</button>
    </div>
  );
}
