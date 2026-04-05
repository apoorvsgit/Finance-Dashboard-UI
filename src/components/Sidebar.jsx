import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: "/",             label: "Overview"      },
    { to: "/transactions", label: "Transactions"  },
    { to: "/insights",     label: "Insights"      },
  ];

  const active = (path) =>
    location.pathname === path
      ? { background: "#1f2937", fontWeight: "600" }
      : {};

  const linkStyle = {
    display: "block",
    padding: "8px 12px",
    borderRadius: "6px",
    color: "white",
    textDecoration: "none",
    fontSize: "14px",
    marginBottom: "4px",
  };

  return (
    <>
      {/* Mobile top bar */}
      <div id="sidebar-mobile-bar">
        <h1 style={{ fontSize: "18px", fontWeight: "600" }}>FinTrack</h1>
        <button
          onClick={() => setOpen(!open)}
          style={{ background: "none", border: "none", color: "white", fontSize: "24px", cursor: "pointer" }}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div id="sidebar-mobile-dropdown">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              style={{ ...linkStyle, ...active(to) }}
            >
              {label}
            </Link>
          ))}
        </div>
      )}

      {/* Desktop sidebar */}
      <div id="sidebar-desktop">
        <h1 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "24px" }}>FinTrack</h1>
        {navLinks.map(({ to, label }) => (
          <Link key={to} to={to} style={{ ...linkStyle, ...active(to) }}>
            {label}
          </Link>
        ))}
      </div>
    </>
  );
}
