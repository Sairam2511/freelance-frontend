import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function PaymentForm() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("CARD");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setSuccess("");
    try {
      await api.post("/payments", {
        projectId,
        amount,
        paymentMethod: method,
      });
      setSuccess("Payment successful! Project marked as completed.");
      setTimeout(() => navigate("/client/projects"), 1200);
    } catch (err) {
      setError(err.response?.data?.error || "Payment failed");
    }
  };

  return (
    <div className="card" style={{ maxWidth: 420 }}>
      <h2>Make Payment</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Amount ($)</label>
          <input type="number" min="1" step="0.01" value={amount}
                 onChange={(e) => setAmount(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Payment Method</label>
          <select value={method} onChange={(e) => setMethod(e.target.value)}>
            <option value="CARD">Credit / Debit Card</option>
            <option value="UPI">UPI</option>
            <option value="PAYPAL">PayPal</option>
          </select>
        </div>
        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}
        <button className="primary" type="submit">Pay Now</button>
      </form>
    </div>
  );
}
