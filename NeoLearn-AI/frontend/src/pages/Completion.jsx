import React from "react";
import { useNavigate, useParams } from "react-router-dom";

const Completion = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const earnedXP = 20;

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f7fb",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "40px",
          borderRadius: "15px",
          width: "500px",
          textAlign: "center",
          boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
        }}
      >
        <h1 style={{ color: "green" }}>🎉 Lesson Completed!</h1>

        <h2>Lesson {id}</h2>

        <p>
          Congratulations! You have successfully completed this lesson.
        </p>

        <h3 style={{ color: "#ff9800" }}>
          ⭐ XP Earned: +{earnedXP}
        </h3>

        <p>🏅 Badge Progress Updated</p>

        <div style={{ marginTop: "30px" }}>
          <button
            onClick={() => navigate("/learning")}
            style={{
              padding: "12px 25px",
              marginRight: "15px",
              background: "#2196f3",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Continue Learning
          </button>

          <button
            onClick={() => navigate("/dashboard")}
            style={{
              padding: "12px 25px",
              background: "#4caf50",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default Completion;