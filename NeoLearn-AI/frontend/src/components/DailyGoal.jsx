import React from "react";
import "../styles/DailyGoal.css";

function DailyGoal({
  completed,
  total
}) {

  const percentage = Math.round(
    (completed / total) * 100
  );

  return (

    <div className="daily-goal">

      <h2>🎯 Today's Goal</h2>

      <p>
        {completed} of {total} tasks completed
      </p>

      <div className="goal-bar">

        <div
          className="goal-fill"
          style={{
            width: `${percentage}%`
          }}
        ></div>

      </div>

      <h3>{percentage}% Completed</h3>

    </div>

  );

}

export default DailyGoal;