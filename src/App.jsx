import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import TableauViz from "./components/TableauViz";
import Home from "./pages/Home";
import About from "./pages/About";

// URLs
const SALES_URL =
  "https://public.tableau.com/views/XYZSalesPerformance_17681368802470/SalesPerformance";
const QUALITY_URL =
  "https://public.tableau.com/views/XYZQualityDashboard/QualityDashboard";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />

            <Route
              path="/sales"
              element={
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                  }}
                >
                  <h2 style={{ marginBottom: "15px", color: "#004772" }}>
                    Sales Performance
                  </h2>
                  <div style={{ flex: 1, minHeight: 0 }}>
                    <TableauViz url={SALES_URL} />
                  </div>
                </div>
              }
            />

            <Route
              path="/quality"
              element={
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                  }}
                >
                  <h2 style={{ marginBottom: "15px", color: "#004772" }}>
                    Quality Control
                  </h2>
                  <div style={{ flex: 1, minHeight: 0 }}>
                    <TableauViz url={QUALITY_URL} />
                  </div>
                </div>
              }
            />

            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
