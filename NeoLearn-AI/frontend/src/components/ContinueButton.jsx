import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ContinueButton.css";

function ContinueButton() {
  const navigate = useNavigate();

  return (
    <button
      className="continue-btn"
      onClick={() => navigate("/lessons")}
    >
      Continue Learning →
    </button>
  );
}

export default ContinueButton;