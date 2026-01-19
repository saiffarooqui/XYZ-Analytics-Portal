import React from "react";
import { NavLink } from "react-router-dom";
import { LayoutDashboard, BarChart3, CheckCircle, Info } from "lucide-react";

const Sidebar = () => {
  const navItems = [
    { path: "/", label: "Home", icon: <LayoutDashboard size={20} /> },
    {
      path: "/sales",
      label: "Sales Performance",
      icon: <BarChart3 size={20} />,
    },
    {
      path: "/quality",
      label: "Quality Control",
      icon: <CheckCircle size={20} />,
    },
    { path: "/about", label: "About Project", icon: <Info size={20} /> },
  ];

  return (
    <nav
      style={{
        width: "var(--sidebar-width)",
        height: "100%",
        backgroundColor: "var(--primary-blue)",
        flexShrink: 0,
        color: "white",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        boxShadow: "2px 0 5px rgba(0,0,0,0.1)",
        zIndex: 10,
        overflowY: "auto",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginBottom: "40px",
          padding: "0 5px",
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            background: "white",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span style={{ color: "#004772", fontWeight: "bold" }}>XYZ</span>
        </div>
        <span
          style={{ color: "white", fontSize: "1.2rem", fontWeight: "bold" }}
        >
          Analytics
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            style={({ isActive }) => ({
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "12px 16px",
              borderRadius: "8px",
              textDecoration: "none",
              color: "white",
              backgroundColor: isActive ? "var(--primary-teal)" : "transparent",
              transition: "all 0.2s",
              fontWeight: isActive ? "600" : "400",
            })}
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </div>

      <div
        style={{
          marginTop: "auto",
          fontSize: "0.8rem",
          opacity: 0.7,
          paddingTop: "20px",
        }}
      >
        © 2026 XYZ Retail
      </div>
    </nav>
  );
};

export default Sidebar;
