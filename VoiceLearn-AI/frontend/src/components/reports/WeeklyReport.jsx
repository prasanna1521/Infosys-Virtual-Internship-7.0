import React, { useEffect, useState } from "react";
import { FaChartLine, FaFire } from "react-icons/fa";
import "../../styles/Reports.css";

function WeeklyReport() {
  const [completed, setCompleted] = useState(0);

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    const users = JSON.parse(localStorage.getItem("users")) || {};
    const user = users[currentUser] || {};

    setCompleted(user.completedSpeakingLessons?.length || 0);
  }, []);

  return (
    <div className="report-card weekly-card">
      <div className="card-header">
        <div className="icon-badge orange">
          <FaChartLine />
        </div>
        <div>
          <h2>Weekly Progress</h2>
          <p className="card-subtitle">Speaking consistency & growth</p>
        </div>
      </div>

      <div className="weekly-body">
        <div className="stat-banner orange-bg">
          <span className="stat-num">{completed}</span>
          <span className="stat-desc">Lessons Practiced This Week</span>
        </div>

        <div className="progress-section">
          <div className="progress-labels">
            <span>Communication Mastery</span>
            <span className="bold-percent">78%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: "78%" }}></div>
          </div>
        </div>

        <div className="streak-tip">
          <FaFire className="fire-icon" />
          <span>Keep up your streak to build long-term speaking fluency!</span>
        </div>
      </div>
    </div>
  );
}

export default WeeklyReport;