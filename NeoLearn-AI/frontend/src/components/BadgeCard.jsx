import React from "react";
import "../styles/BadgeCard.css";

function BadgeCard({ badge, earned }) {
  return (
    <div className="badge-card">
      <div className="badge-icon">
        🏅
      </div>

      <h3>{badge}</h3>

      <p>
        {earned
          ? "Unlocked"
          : "Locked"}
      </p>
    </div>
  );
}

export default BadgeCard;