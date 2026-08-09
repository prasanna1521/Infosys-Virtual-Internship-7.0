import React from "react";
import "../styles/ProgressBar.css";

function ProgressBar({ progress = 0 }) {
  return (
    <div className="progress-container">
      <div className="progress-info">
        <span>Learning Progress</span>
        <span>{progress}%</span>
      </div>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
}

export default ProgressBar;