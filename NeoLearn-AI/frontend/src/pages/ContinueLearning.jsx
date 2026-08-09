import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ContinueLearning.css";

function ContinueLearning() {

  const navigate = useNavigate();

  return (

    <div className="continue-page">

      <h1>📚 Continue Learning</h1>

      <p>
        Continue your AI-powered learning journey.
      </p>

      <button
        onClick={() => navigate("/ai-lesson")}
      >
        🤖 Generate AI Lesson
      </button>

    </div>

  );

}

export default ContinueLearning;