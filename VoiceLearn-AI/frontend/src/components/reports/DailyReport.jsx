import React, { useEffect, useState } from "react";
import { FaCalendarDay, FaMicrophone, FaStar, FaCoins, FaCheckCircle } from "react-icons/fa";
import "../../styles/Reports.css";

function DailyReport() {
  const [data, setData] = useState({
    lessons: 0,
    xp: 0,
    coins: 0,
    score: 0
  });

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    const users = JSON.parse(localStorage.getItem("users")) || {};
    const user = users[currentUser] || {};
    const lessonCount = user.completedSpeakingLessons?.length || 0;

    setData({
      lessons: lessonCount,
      xp: user.xp || 0,
      coins: user.coins || 0,
      score: lessonCount ? Math.min(80 + lessonCount * 2, 100) : 0
    });
  }, []);

  return (
    <div className="report-card daily-card">
      <div className="card-header">
        <div className="icon-badge blue">
          <FaCalendarDay />
        </div>
        <div>
          <h2>Today's Progress</h2>
          <p className="card-subtitle">Real-time daily activity</p>
        </div>
      </div>

      <div className="report-grid">
        <div className="report-item">
          <div className="item-icon blue">
            <FaMicrophone />
          </div>
          <div className="item-info">
            <span className="item-label">Speaking Lessons</span>
            <span className="item-value">{data.lessons} Completed</span>
          </div>
        </div>

        <div className="report-item">
          <div className="item-icon yellow">
            <FaStar />
          </div>
          <div className="item-info">
            <span className="item-label">XP Earned</span>
            <span className="item-value">{data.xp} XP</span>
          </div>
        </div>

        <div className="report-item">
          <div className="item-icon amber">
            <FaCoins />
          </div>
          <div className="item-info">
            <span className="item-label">Coins</span>
            <span className="item-value">{data.coins}</span>
          </div>
        </div>

        <div className="report-item">
          <div className="item-icon green">
            <FaCheckCircle />
          </div>
          <div className="item-info">
            <span className="item-label">Speaking Score</span>
            <span className="item-value">{data.score}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DailyReport;
