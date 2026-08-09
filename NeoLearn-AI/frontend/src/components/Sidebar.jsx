import React from "react";
import { Link } from "react-router-dom";
import "../styles/Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">

      <h2>📚 Menu</h2>

      <Link to="/dashboard">🏠 Dashboard</Link>

      <Link to="/assessment">📝 Assessment</Link>

      <Link to="/recommendations">🤖 AI Report</Link>

      <Link to="/lesson">📖 Lessons</Link>

      <Link to="/profile">👤 Profile</Link>

    </div>
  );
}

export default Sidebar;