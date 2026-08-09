import React from "react";
import "../styles/XPCard.css";

function XPCard({ xp = 0 }) {
  return (
    <div className="xp-card">
      <h3>⭐ Total XP</h3>

      <h1>{xp}</h1>
    </div>
  );
}

export default XPCard;