import React from "react";
import { useLocation } from "react-router-dom";

function Dashboard() {
  const location = useLocation();
  const role = location.state?.role || "Unknown";

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto", padding: "25px", border: "2px solid #ccc", borderRadius: "10px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>{role} Dashboard</h2>
      <p>Welcome, {role}! This dashboard is customized for your role.</p>
    </div>
  );
}

export default Dashboard;
