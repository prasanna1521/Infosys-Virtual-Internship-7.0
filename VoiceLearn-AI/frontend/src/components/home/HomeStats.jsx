import React, { useEffect, useState } from "react";
import "../../styles/Home.css"; // మీ CSS ఫైల్ Path కి అనుగుణంగా మార్చుకోండి

const HomeStats = () => {
  const [stats, setStats] = useState({
    streak: 0,
    xp: 0,
    lessonsCompleted: 0,
    aiScore: 0
  });

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    const users = JSON.parse(localStorage.getItem("users")) || {};
    const user = users[currentUser] || {};
    const completedList = user.completedSpeakingLessons || [];

    const currentStreak = user.streak !== undefined ? user.streak : (completedList.length || 0);
    const currentXp = user.xp || 0;
    const completedCount = completedList.length || user.completedLessons || 0;
    const calculatedScore = completedCount > 0 ? Math.min(85 + completedCount * 2, 98) : 0;

    setStats({
      streak: currentStreak,
      xp: currentXp,
      lessonsCompleted: completedCount,
      aiScore: user.aiScore || calculatedScore
    });
  }, []);

  return (
    <div className="home-container">
      {/* Main Dynamic Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <h2>🔥 {stats.streak}</h2>
          <p>Day Streak</p>
        </div>

        <div className="stat-card">
          <h2>⭐ {stats.xp}</h2>
          <p>XP Earned</p>
        </div>

        <div className="stat-card">
          <h2>📚 {stats.lessonsCompleted}</h2>
          <p>Lessons Completed</p>
        </div>

        <div className="stat-card">
          <h2>🎯 {stats.aiScore}%</h2>
          <p>AI Score</p>
        </div>
      </div>

      {/* Dynamic Achievements Section */}
      <div className="achievements-section">
        <h3>🏆 Your Achievements</h3>
        <p>Keep learning and unlock new milestones</p>

        <div className="achievements-grid">
          <div className="achievement-card">
            <span className="icon">🔥</span>
            <div>
              <h4>{stats.streak} Day Streak</h4>
              <p>
                {stats.streak > 0
                  ? `Practiced continuously for ${stats.streak} ${stats.streak === 1 ? "day" : "days"}.`
                  : "Start practicing today to build your streak!"}
              </p>
            </div>
          </div>

          <div className="achievement-card">
            <span className="icon">⭐</span>
            <div>
              <h4>{stats.xp} XP</h4>
              <p>Earned through speaking activities.</p>
            </div>
          </div>

          <div className="achievement-card">
            <span className="icon">🎤</span>
            <div>
              <h4>Voice Master</h4>
              <p>
                {stats.lessonsCompleted >= 100
                  ? "Completed more than 100 speaking sessions."
                  : `Completed ${stats.lessonsCompleted}/100 speaking sessions.`}
              </p>
            </div>
          </div>

          <div className="achievement-card">
            <span className="icon">🤖</span>
            <div>
              <h4>AI Explorer</h4>
              <p>Used AI Feedback in multiple lessons.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeStats;
