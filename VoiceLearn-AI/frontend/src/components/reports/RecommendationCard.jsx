import React from "react";
import { FaRobot, FaLightbulb } from "react-icons/fa";
import "../../styles/Reports.css";

function RecommendationCard() {
  return (
    <div className="report-card ai-recommendation-card">
      <div className="card-header">
        <div className="icon-badge teal">
          <FaRobot />
        </div>
        <div>
          <h2>AI Recommendation</h2>
          <p className="card-subtitle">Personalized voice learning advice</p>
        </div>
      </div>

      <ul className="recommendation-list">
        <li>
          <FaLightbulb className="bulb-icon" />
          <span>Practice speaking for 15 minutes daily.</span>
        </li>
        <li>
          <FaLightbulb className="bulb-icon" />
          <span>Revise completed lessons to improve pronunciation clarity.</span>
        </li>
        <li>
          <FaLightbulb className="bulb-icon" />
          <span>Focus on word emphasis and sentence flow.</span>
        </li>
        <li>
          <FaLightbulb className="bulb-icon" />
          <span>Complete your next unlocked module to maintain momentum.</span>
        </li>
      </ul>
    </div>
  );
}

export default RecommendationCard;
