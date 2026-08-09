import React from "react";
import "../styles/AchievementCard.css";

function AchievementCard({
  title,
  description,
  icon,
  earned
}) {
  return (
    <div className={`achievement-card ${earned ? "earned" : ""}`}>
      <div className="achievement-icon">
        {icon}
      </div>

      <h3>{title}</h3>

      <p>{description}</p>

      <button disabled={!earned}>
        {earned ? "Unlocked" : "Locked"}
      </button>
    </div>
  );
}

export default AchievementCard;