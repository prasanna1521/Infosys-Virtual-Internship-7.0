import React from "react";

const ProgressCard = () => {
  return (
    <div className="card text-center shadow p-3">
      <h4>📚 Progress</h4>

      <div className="progress mt-3">
        <div
          className="progress-bar"
          style={{ width: "40%" }}
        >
          40%
        </div>
      </div>
    </div>
  );
};

export default ProgressCard;