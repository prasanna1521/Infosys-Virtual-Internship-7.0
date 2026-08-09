import React, { useEffect, useState } from "react";
import DashboardCards from "../components/dashboard/DashboardCards";
import DashboardCharts from "../components/dashboard/DashboardCharts";
import DailyReport from "../components/reports/DailyReport";
import WeeklyReport from "../components/reports/WeeklyReport";
import MonthlyReport from "../components/reports/MonthlyReport";
import RecommendationCard from "../components/reports/RecommendationCard";
import { FaGraduationCap, FaFire, FaAward } from "react-icons/fa";
import "../styles/Dashboard.css";

const Dashboard = () => {
  const [userData, setUserData] = useState({
    username: "Learner",
    xp: 0,
    coins: 0,
    completedLessons: 0,
    streak: 0,
    lessonsList: []
  });

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    const users = JSON.parse(localStorage.getItem("users")) || {};
    const user = users[currentUser] || {};

    const completedList = user.completedSpeakingLessons || [];

    setUserData({
      username: currentUser ? currentUser.split("@")[0] : "Learner", // Email బదులు పేరు మార్చడానికి
      xp: user.xp || 0,
      coins: user.coins || 0,
      completedLessons: completedList.length,
      streak: user.streak || (completedList.length > 0 ? 5 : 0), // ఒకే రకమైన Streak
      lessonsList: completedList
    });
  }, []);

  return (
    <div className="dashboard-container">
      {/* Top Hero Banner */}
      <div className="dashboard-hero">
        <div className="hero-content">
          <span className="welcome-badge">
            <FaGraduationCap /> VoiceLearn AI Dashboard
          </span>
          <h1>Welcome back, <span className="highlight-name">{userData.username}</span>! 👋</h1>
          <p>Track your daily speaking practice, XP stats, and personalized recommendations.</p>
        </div>
        <div className="hero-stats">
          <div className="quick-stat">
            <FaFire className="stat-icon fire" />
            <div>
              <span className="stat-title">Streak</span>
              <span className="stat-val">{userData.streak} Days</span>
            </div>
          </div>
          <div className="quick-stat">
            <FaAward className="stat-icon badge-icon" />
            <div>
              <span className="stat-title">Level</span>
              <span className="stat-val">Intermediate</span>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Metrics */}
      <section className="dashboard-section">
        <DashboardCards userData={userData} />
      </section>

      {/* Main Grid Layout */}
      <div className="dashboard-main-grid">
        <div className="dashboard-left-col">
          <div className="section-card">
            <h3 className="section-title">📈 Performance Analytics</h3>
            <DashboardCharts userData={userData} />
          </div>

          <div className="reports-dual-grid">
            <WeeklyReport userData={userData} />
            <MonthlyReport userData={userData} />
          </div>
        </div>

        <div className="dashboard-right-col">
          <DailyReport userData={userData} />
          <RecommendationCard />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
