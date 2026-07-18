import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";

import Login from "./pages/Login";
import Register from "./pages/Register";

import ClientDashboard from "./components/ClientPortal/ClientDashboard";
import PostProject from "./components/ClientPortal/PostProject";
import MyProjects from "./components/ClientPortal/MyProjects";

import FreelancerDashboard from "./components/FreelancerPortal/FreelancerDashboard";
import BrowseProjects from "./components/FreelancerPortal/BrowseProjects";
import MyBids from "./components/FreelancerPortal/MyBids";

import BidList from "./components/Bidding/BidList";

import ProjectTracking from "./components/Tracking/ProjectTracking";

import PaymentForm from "./components/Payments/PaymentForm";
import PaymentHistory from "./components/Payments/PaymentHistory";

function PrivateRoute({ children, role }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  return children;
}

function NavBar() {
  const { user, logout } = useAuth();
  return (
    <nav className="navbar">
      <span className="brand">Freelance PMS</span>
      <div className="nav-links">
        {!user && <Link to="/login">Login</Link>}
        {!user && <Link to="/register">Register</Link>}
        {user && user.role === "CLIENT" && <Link to="/client">Client Portal</Link>}
        {user && user.role === "CLIENT" && <Link to="/client/post-project">Post Project</Link>}
        {user && user.role === "FREELANCER" && <Link to="/freelancer">Freelancer Portal</Link>}
        {user && user.role === "FREELANCER" && <Link to="/freelancer/browse">Browse Projects</Link>}
        {user && user.role === "FREELANCER" && <Link to="/freelancer/my-bids">My Bids</Link>}
        {user && <span className="welcome">Hi, {user.name}</span>}
        {user && <button onClick={logout}>Logout</button>}
      </div>
    </nav>
  );
}

function Home() {
  const { user } = useAuth();
  if (!user) {
    return (
      <div className="home">
        <h1>Freelance Project Management System</h1>
        <p>Clients post projects, freelancers bid, and completed projects are managed online.</p>
        <Link to="/login">Get Started</Link>
      </div>
    );
  }
  return <Navigate to={user.role === "CLIENT" ? "/client" : "/freelancer"} />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <NavBar />
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Client Portal */}
            <Route path="/client" element={<PrivateRoute role="CLIENT"><ClientDashboard /></PrivateRoute>} />
            <Route path="/client/post-project" element={<PrivateRoute role="CLIENT"><PostProject /></PrivateRoute>} />
            <Route path="/client/projects" element={<PrivateRoute role="CLIENT"><MyProjects /></PrivateRoute>} />
            <Route path="/client/payments/:projectId" element={<PrivateRoute role="CLIENT"><PaymentForm /></PrivateRoute>} />

            {/* Freelancer Portal */}
            <Route path="/freelancer" element={<PrivateRoute role="FREELANCER"><FreelancerDashboard /></PrivateRoute>} />
            <Route path="/freelancer/browse" element={<PrivateRoute role="FREELANCER"><BrowseProjects /></PrivateRoute>} />
            <Route path="/freelancer/my-bids" element={<PrivateRoute role="FREELANCER"><MyBids /></PrivateRoute>} />

            {/* Bidding (client-side viewing of bids for a project) */}
            <Route path="/projects/:projectId/bids" element={<PrivateRoute><BidList /></PrivateRoute>} />

            {/* Project Tracking - shared */}
            <Route path="/projects/:projectId/tracking" element={<PrivateRoute><ProjectTracking /></PrivateRoute>} />

            {/* Payments */}
            <Route path="/payments/history" element={<PrivateRoute><PaymentHistory /></PrivateRoute>} />

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
