import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/navbar.css";

import {
  FaMicrophone,
  FaFire,
  FaStar,
  FaBell,
  FaRobot,
  FaUserCircle
} from "react-icons/fa";

function Navbar() {
  const navigate = useNavigate();

  const [userData, setUserData] = useState({
    name: "Learner",
    streak: 0,
    xp: 0
  });

  useEffect(() => {
    const loadUserData = (event) => {
      // Custom Event ద్వారా పేరు వచ్చినట్లయితే
      if (event && event.detail && event.detail.name) {
        setUserData((prev) => ({ ...prev, name: event.detail.name }));
        return;
      }

      // LocalStorage నుండి అన్ని రకాల Keys ని చెక్ చేస్తుంది
      const currentUser = localStorage.getItem("currentUser");
      const users = JSON.parse(localStorage.getItem("users")) || {};
      const voiceUser = JSON.parse(localStorage.getItem("voicelearnUser")) || {};

      const userFromUsers = currentUser ? users[currentUser] : null;

      const updatedName =
        (userFromUsers && userFromUsers.name) ||
        voiceUser.name ||
        (currentUser ? currentUser.split("@")[0] : "Learner");

      const userObj = userFromUsers || voiceUser || {};
      const completedLessons = userObj.completedSpeakingLessons || [];

      setUserData({
        name: updatedName,
        streak: userObj.streak !== undefined ? userObj.streak : (completedLessons.length || 3),
        xp: userObj.xp || 160
      });
    };

    loadUserData();

    // Event Listeners
    window.addEventListener("profileUpdated", loadUserData);
    window.addEventListener("storage", loadUserData);

    return () => {
      window.removeEventListener("profileUpdated", loadUserData);
      window.removeEventListener("storage", loadUserData);
    };
  }, []);

  const logout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  const openProfile = () => {
    navigate("/profile");
  };

  return (
    <nav
      className="navbar"
      style={{
        width: "calc(100% - 40px)",
        maxWidth: "1400px",
        margin: "16px auto",
        padding: "12px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "20px",
        background: "#ffffff",
        borderRadius: "20px",
        boxShadow: "0 10px 25px rgba(0, 0, 0, 0.08)",
        border: "1px solid #e2e8f0",
        position: "sticky",
        top: "15px",
        zIndex: 1000,
        boxSizing: "border-box"
      }}
    >
      {/* LOGO */}
      <div
        className="navbar-logo"
        onClick={() => navigate("/home")}
        style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }}
      >
        <div
          className="logo-icon"
          style={{
            width: "44px",
            height: "44px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "12px",
            background: "linear-gradient(135deg, #2563eb, #00c6ff)",
            color: "white",
            fontSize: "20px",
            boxShadow: "0 4px 12px rgba(37, 99, 235, 0.25)"
          }}
        >
          <FaMicrophone />
        </div>
        <div className="logo-text" style={{ display: "flex", flexDirection: "column" }}>
          <h2 style={{ margin: 0, fontSize: "22px", fontWeight: 700, color: "#0f172a", lineHeight: 1.1 }}>
            Voice<span style={{ color: "#2563eb" }}>Learn</span> AI
          </h2>
          <p style={{ margin: "3px 0 0", fontSize: "12px", color: "#64748b" }}>AI English Coach</p>
        </div>
      </div>

      {/* LINKS */}
      <div className="navbar-links" style={{ display: "flex", alignItems: "center", gap: "24px" }}>
        <Link to="/home" style={{ textDecoration: "none", color: "#475569", fontSize: "15px", fontWeight: 600 }}>
          Home
        </Link>
        <Link to="/speaking-practice" style={{ textDecoration: "none", color: "#475569", fontSize: "15px", fontWeight: 600 }}>
          Voice Practice
        </Link>
        <Link to="/lessons" style={{ textDecoration: "none", color: "#475569", fontSize: "15px", fontWeight: 600 }}>
          Lessons
        </Link>
        <Link to="/dashboard" style={{ textDecoration: "none", color: "#475569", fontSize: "15px", fontWeight: 600 }}>
          Dashboard
        </Link>
        <Link to="/gamification" style={{ textDecoration: "none", color: "#475569", fontSize: "15px", fontWeight: 600 }}>
          Achievements
        </Link>
      </div>

      {/* RIGHT SIDE */}
      <div className="navbar-right" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div
          className="ai-online"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "6px 14px",
            borderRadius: "20px",
            background: "#dcfce7",
            color: "#15803d",
            fontSize: "13px",
            fontWeight: 600
          }}
        >
          <span className="online-dot" style={{ color: "#22c55e" }}>●</span>
          <FaRobot /> AI Online
        </div>

        {/* Dynamic Streak Badge */}
        <div
          className="navbar-stat"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "8px 14px",
            background: "#f1f5f9",
            borderRadius: "16px",
            color: "#334155",
            fontSize: "14px",
            fontWeight: 700
          }}
        >
          <FaFire style={{ color: "#ef4444" }} />
          <span>{userData.streak}</span>
        </div>

        {/* Dynamic XP Badge */}
        <div
          className="navbar-stat"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "8px 14px",
            background: "#f1f5f9",
            borderRadius: "16px",
            color: "#334155",
            fontSize: "14px",
            fontWeight: 700
          }}
        >
          <FaStar style={{ color: "#eab308" }} />
          <span>{userData.xp}</span>
        </div>

        <button
          className="notification-btn"
          type="button"
          style={{
            width: "40px",
            height: "40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #e2e8f0",
            background: "#f8fafc",
            borderRadius: "50%",
            color: "#475569",
            cursor: "pointer"
          }}
        >
          <FaBell />
        </button>

        <button
          type="button"
          className="navbar-profile"
          onClick={openProfile}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "6px 14px",
            borderRadius: "20px",
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            color: "#0f172a",
            fontSize: "14px",
            fontWeight: 600,
            cursor: "pointer"
          }}
        >
          <FaUserCircle style={{ fontSize: "20px", color: "#2563eb" }} />
          <span>{userData.name}</span>
        </button>

        <button
          className="logout-btn"
          onClick={logout}
          type="button"
          style={{
            padding: "9px 18px",
            border: "none",
            borderRadius: "14px",
            background: "#2563eb",
            color: "white",
            fontSize: "14px",
            fontWeight: 600,
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;