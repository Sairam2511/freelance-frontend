import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

export default function PaymentHistory() {
  const { user } = useAuth();
  const [payments, setPayments] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const endpoint = user.role === "CLIENT"
      ? `/payments/client/${user.id}`
      : `/payments/freelancer/${user.id}`;

    api.get(endpoint)
      .then((res) => setPayments(res.data))
      .catch((err) => setError(err.response?.data?.error || "Failed to load payments"));
  }, [user]);

  return (
    <div>
      <h2>Payment History</h2>
      {error && <div className="error">{error}</div>}
      <table>
        <thead>
          <tr><th>Project</th><th>Amount</th><th>Method</th><th>Status</th><th>Date</th></tr>
        </thead>
        <tbody>
          {payments.map((p) => (
            <tr key={p.id}>
              <td>{p.project.title}</td>
              <td>${p.amount}</td>
              <td>{p.paymentMethod}</td>
              <td><span className={`status-badge status-${p.status}`}>{p.status}</span></td>
              <td>{new Date(p.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
