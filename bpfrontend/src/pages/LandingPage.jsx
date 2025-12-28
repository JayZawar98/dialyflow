import React from "react";
import TopAppBar from "../components/TopAppBar.jsx";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div>
      <TopAppBar />
      <main className="container">
        <h1>BP Frontend - Landing Page</h1>
        <p>This is a simple scaffolded landing page for a demo application.</p>
        <div style={{ marginTop: 20 }}>
          <button className="button" onClick={() => navigate('/dashboardLogin')}>Register / Login</button>
        </div>
      </main>
    </div>
  );
}
