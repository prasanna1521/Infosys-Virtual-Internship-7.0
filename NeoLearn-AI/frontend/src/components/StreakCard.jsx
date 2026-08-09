import React from "react";

function StreakCard({ streak }) {

  return (
    <div
      style={{
        background: "#ff7043",
        color: "white",
        padding: "20px",
        borderRadius: "15px",
        display: "flex",
        alignItems: "center",
        gap: "20px"
      }}
    >
      <div style={{ fontSize: "45px" }}>🔥</div>

      <div>
        <h3>Current Streak</h3>
        <h1>{streak} Days</h1>
      </div>
    </div>
  );
}

export default StreakCard;