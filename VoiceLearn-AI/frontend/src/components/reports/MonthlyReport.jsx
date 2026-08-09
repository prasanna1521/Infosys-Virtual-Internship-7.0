import React, { useEffect, useState } from "react";
import { FaTrophy, FaRocket } from "react-icons/fa";
import "../../styles/Reports.css";

function MonthlyReport() {
  const [xp, setXp] = useState(0);

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    const users = JSON.parse(localStorage.getItem("users")) || {};
    setXp(users[currentUser]?.xp || 0);
  }, []);

  return (
    <div className="report-card monthly-card">
      <div className="card-header">
        <div className="icon-badge purple">
          <FaTrophy />
        </div>
        <div>
          <h2>Monthly Achievement</h2>
          <p className="card-subtitle">Overall skill & milestone progress</p>
        </div>
      </div>

      <div className="monthly-body">
        <div className="xp-hero-box">
          <span className="xp-hero-title">Total XP Growth</span>
          <h1 className="xp-hero-value">+{xp}</h1>
        </div>

        <div className="skill-box">
          <h3><FaRocket className="rocket-icon" /> Skill Development</h3>
          <p>Your pronunciation, fluency, and confidence are consistently improving.</p>
          <div className="pill-tags">
            <span className="tag">Pronunciation +15%</span>
            <span className="tag">Fluency +20%</span>
            <span className="tag">Vocabulary +10%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MonthlyReport;
