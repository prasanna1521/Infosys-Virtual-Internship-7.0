import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import ProgressBar from "../components/ProgressBar";
import XPCard from "../components/XPCard";
import BadgeCard from "../components/BadgeCard";
import StreakCard from "../components/StreakCard";
import ContinueButton from "../components/ContinueButton";

import "../styles/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const currentUser = localStorage.getItem("currentUser");
  const username = localStorage.getItem("username") || "Student";

  const [userData, setUserData] = useState({
    xp: 0,
    coins: 0,
    streak: 1,
    completedLessons: 0,
    lastLoginDate: "",
  });

  useEffect(() => {
    let users =
      JSON.parse(localStorage.getItem("users")) || {};

    if (!users[currentUser]) {
      users[currentUser] = {
        xp: 0,
        coins: 0,
        streak: 1,
        completedLessons: 0,
        completedLessonIds: [],
        lastLoginDate: "",
      };
    }

    let user = users[currentUser];

    const today = new Date().toISOString().split("T")[0];

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split("T")[0];

    if (!user.lastLoginDate) {
      user.streak = 1;
    } else if (user.lastLoginDate === today) {
      // same day
    } else if (user.lastLoginDate === yesterdayStr) {
      user.streak += 1;
    } else {
      user.streak = 1;
    }

    user.lastLoginDate = today;

    users[currentUser] = user;

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    setUserData({ ...user });
  }, [currentUser]);

  const xp = userData.xp || 0;
  const coins = userData.coins || 0;
  const streak = userData.streak || 1;
  const completedLessons = userData.completedLessons || 0;

  const totalLessons = 62;

  const progress = Math.round(
    (completedLessons / totalLessons) * 100
  );

  const badges = [
    {
      title: "🥉 Bronze Learner",
      unlocked: completedLessons >= 5,
    },
    {
      title: "🥈 Silver Learner",
      unlocked: completedLessons >= 10,
    },
    {
      title: "🥇 Gold Learner",
      unlocked: completedLessons >= 25,
    },
    {
      title: "💎 Diamond Learner",
      unlocked: completedLessons >= 50,
    },
  ];

  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <h1>Welcome, {username} 👋</h1>
        <p>Keep learning with NeoLearn AI</p>
      </div>

      <div className="dashboard-grid">

        <XPCard xp={xp} />

        <div className="coin-card">
          <h3>🪙 Coins</h3>
          <h1>{coins}</h1>
        </div>

        <StreakCard streak={streak} />

      </div>

      <ProgressBar progress={progress} />

      <div className="lesson-summary">

        <div className="summary-card">
          <h3>Completed Lessons</h3>
          <h2>
            {completedLessons}/{totalLessons}
          </h2>
        </div>

        <div className="summary-card">
          <h3>Current Level</h3>
          <h2>
            {progress < 30
              ? "Beginner"
              : progress < 70
              ? "Intermediate"
              : "Advanced"}
          </h2>
        </div>

      </div>

      <h2 className="badge-title">
        🏆 Achievements
      </h2>

      <div className="badge-grid">

        {badges.map((badge, index) => (
          <BadgeCard
            key={index}
            badge={badge.title}
            earned={badge.unlocked}
          />
        ))}

      </div>

      <div className="dashboard-actions">

        <ContinueButton />

        <button
          className="recommend-btn"
          onClick={() => navigate("/recommendations")}
        >
          AI Recommendation
        </button>

        <button
          className="progress-btn"
          onClick={() => navigate("/progress")}
        >
          View Progress
        </button>

        <button
          className="achievement-btn"
          onClick={() => navigate("/achievements")}
        >
          Achievements
        </button>

      </div>

    </div>
  );
}

export default Dashboard;