import React from "react";

const RecommendationCard = ({ lesson, reason }) => {
  return (
    <div
      style={{
        border: "2px solid green",
        borderRadius: "10px",
        padding: "20px",
        margin: "15px",
      }}
    >
      <h3>{lesson}</h3>

      <p>{reason}</p>

      <button>Learn Now</button>
    </div>
  );
};

export default RecommendationCard;