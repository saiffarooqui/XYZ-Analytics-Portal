import React from "react";

const About = () => {
  return (
    <div
      style={{
        maxWidth: "800px",
        background: "white",
        padding: "40px",
        borderRadius: "12px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
      }}
    >
      <h1>About This Project</h1>

      <section style={{ marginBottom: "30px" }}>
        <h2>Project Scope</h2>
        <p>
          The XYZ Retail Chain Analytics Portal was designed to bridge the gap
          between sales figures and operational reality. By unifying these
          datasets, we provide a holistic view of store performance.
        </p>
      </section>

      <section style={{ marginBottom: "30px" }}>
        <h2>Data Sources</h2>
        <ul style={{ paddingLeft: "20px", lineHeight: "1.8", color: "#555" }}>
          <li>
            <strong>xyz_Sales.csv:</strong> Monthly transactional data including
            Revenue, Footfall, and Margins.
          </li>
          <li>
            <strong>xyz_Quality.csv:</strong> Operational metrics including
            Returns, Defects, and Compliance scores.
          </li>
        </ul>
      </section>

      <section style={{ marginBottom: "30px" }}>
        <h2>Tech Stack</h2>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {["React 18", "Tableau Public", "Vite", "CSS Modules"].map((tag) => (
            <span
              key={tag}
              style={{
                background: "#F2F1F2",
                padding: "5px 15px",
                borderRadius: "20px",
                fontSize: "0.9rem",
                color: "#004772",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      <section>
        <h2>Developer Notes</h2>
        <p>
          Designed by Saif Farooqui. <br />
          Assumptions: Data is aggregated at a monthly level per outlet. Target
          resolution for dashboards is 1366px wide.
        </p>
      </section>
    </div>
  );
};

export default About;
