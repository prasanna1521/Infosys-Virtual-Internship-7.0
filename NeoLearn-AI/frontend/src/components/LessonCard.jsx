import React from "react";
import "../styles/LessonCard.css";

function LessonCard({
  title,
  description,
  xp,
  difficulty,
  onStart
}) {

  return (

    <div className="lesson-card">

      <div className="lesson-header">

        <h2>{title}</h2>

        <span className="difficulty">
          {difficulty}
        </span>

      </div>

      <p>{description}</p>

      <div className="lesson-footer">

        <span>⭐ {xp} XP</span>

        <button onClick={onStart}>
          Start Lesson
        </button>

      </div>

    </div>

  );
}

export default LessonCard;