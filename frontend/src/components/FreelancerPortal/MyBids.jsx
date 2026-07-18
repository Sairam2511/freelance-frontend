import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

export default function MyBids() {
  const [bids, setBids] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/bids/my")
      .then((res) => setBids(res.data))
      .catch((err) => setError(err.response?.data?.error || "Failed to load bids"));
  }, []);

  return (
    <div>
      <h2>My Bids</h2>
      {error && <div className="error">{error}</div>}
      <table>
        <thead>
          <tr><th>Project</th><th>Amount</th><th>Delivery (days)</th><th>Status</th><th></th></tr>
        </thead>
        <tbody>
          {bids.map((b) => (
            <tr key={b.id}>
              <td>{b.project.title}</td>
              <td>${b.amount}</td>
              <td>{b.deliveryDays}</td>
              <td><span className={`status-badge status-${b.status}`}>{b.status}</span></td>
              <td>
                {b.status === "ACCEPTED" && (
                  <Link to={`/projects/${b.project.id}/tracking`}>Track Project</Link>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
