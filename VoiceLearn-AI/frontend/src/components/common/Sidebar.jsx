import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div
      className="bg-light border-end"
      style={{ width: "250px", minHeight: "100vh" }}
    >
      <h4 className="text-center py-3">Menu</h4>

      <ul className="list-group list-group-flush">
        {/* ❌ పాతది: to="/" */}
        {/* ✅ మార్చబడినది: to="/home" */}
        <Link to="/home" className="list-group-item list-group-item-action">
          🏠 Home
        </Link>

        <Link
          to="/speaking"
          className="list-group-item list-group-item-action"
        >
          🎤 Speaking Practice
        </Link>

        <Link
          to="/dashboard"
          className="list-group-item list-group-item-action"
        >
          📊 Dashboard
        </Link>

        <Link
          to="/reports"
          className="list-group-item list-group-item-action"
        >
          📑 Reports
        </Link>
      </ul>
    </div>
  );
};

export default Sidebar;
