import React from "react";
import "../styles/AchievementPopup.css";

function AchievementPopup({
  show,
  title,
  message,
  onClose
}) {

  if (!show) return null;

  return (

    <div className="popup-overlay">

      <div className="popup">

        <h1>🏆</h1>

        <h2>{title}</h2>

        <p>{message}</p>

        <button onClick={onClose}>
          Continue
        </button>

      </div>

    </div>

  );

}

export default AchievementPopup;