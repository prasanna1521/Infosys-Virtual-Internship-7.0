import React from "react";
import "../styles/ProgressCard.css";

function ProgressCard({
  title,
  score,
  color
}) {
  return (
    <div className="progress-card">

      <h3>{title}</h3>

      <div className="progress-bar">

        <div
          className="progress-fill"
          style={{
            width: `${score}%`,
            background: color
          }}
        >
        </div>

      </div>

      <h2>{score}%</h2>

    </div>
  );
}

export default ProgressCard;