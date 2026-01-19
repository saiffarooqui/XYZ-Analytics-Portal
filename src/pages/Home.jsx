import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const Card = ({ title, desc, path, color }) => (
    <div
      onClick={() => navigate(path)}
      style={{
        background: "white",
        padding: "30px",
        borderRadius: "12px",
        boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
        cursor: "pointer",
        borderTop: `5px solid ${color}`,
        transition: "transform 0.2s",
      }}
      className="hover-card"
    >
      <h3 style={{ color: "#004772", marginBottom: "10px" }}>{title}</h3>
      <p>{desc}</p>
      <span style={{ color: color, fontWeight: "bold", fontSize: "0.9rem" }}>
        View Dashboard →
      </span>
    </div>
  );

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
      <header style={{ marginBottom: "50px", textAlign: "center" }}>
        <h1 style={{ fontSize: "2.5rem" }}>Welcome to XYZ Analytics</h1>
        <p style={{ fontSize: "1.2rem" }}>
          Unified Portal for Retail Sales & Operational Quality
        </p>
      </header>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "30px",
        }}
      >
        <Card
          title="Sales Performance"
          desc="Analyze revenue trends, profit margins, and outlet efficiency."
          path="/sales"
          color="#18827D"
        />
        <Card
          title="Quality Control"
          desc="Monitor defect rates, returns, and customer satisfaction."
          path="/quality"
          color="#DA3069"
        />
      </div>

      <div
        style={{
          marginTop: "50px",
          background: "white",
          padding: "30px",
          borderRadius: "12px",
        }}
      >
        <h2>Executive Summary</h2>
        <p>
          This portal integrates data from 10 Bangalore outlets. Use the sidebar
          to navigate between financial KPIs and operational health metrics. The
          goal is to identify high-traffic/low-conversion stores and correlate
          them with operational bottlenecks like stockouts or defects.
        </p>
      </div>
    </div>
  );
};

export default Home;
