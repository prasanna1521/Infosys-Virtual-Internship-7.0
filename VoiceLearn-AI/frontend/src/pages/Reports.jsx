import React from "react";

import DailyReport from "../components/reports/DailyReport";
import WeeklyReport from "../components/reports/WeeklyReport";
import MonthlyReport from "../components/reports/MonthlyReport";
import RecommendationCard from "../components/reports/RecommendationCard";

const Reports = () => {
  return (
    <div className="container mt-4">
      <h2>📑 Learning Reports</h2>

      <DailyReport />

      <WeeklyReport />

      <MonthlyReport />

      <RecommendationCard />
    </div>
  );
};

export default Reports;