import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Evaluation.css";

function Evaluation() {

  const navigate = useNavigate();

  const report =
    JSON.parse(localStorage.getItem("evaluationReport")) || {};

  const getColor = (score) => {

    if (score >= 80) return "#22c55e";

    if (score >= 60) return "#f59e0b";

    return "#ef4444";

  };

  const Card = ({ title, score, icon }) => (

    <div className="score-card">

      <div
        className="circle"
        style={{
          background: `conic-gradient(
            ${getColor(score)} ${score * 3.6}deg,
            #e5e7eb 0deg
          )`,
        }}
      >

        <div className="inner-circle">

          {score}%

        </div>

      </div>

      <h3>

        {icon} {title}

      </h3>

    </div>

  );

  return (

    <div className="evaluation-page">

      <div className="evaluation-container">

        <h1>📊 AI Performance Evaluation</h1>

        <p>

          NeoLearn AI analyzed your complete lesson performance.

        </p>

        <div className="scores-grid">

          <Card
            title="Reading"
            score={report.reading || 0}
            icon="📖"
          />

          <Card
            title="Writing"
            score={report.writing || 0}
            icon="✍"
          />

          <Card
            title="Speaking"
            score={report.speaking || 0}
            icon="🎤"
          />

          <Card
            title="Quiz"
            score={report.quiz || 0}
            icon="📝"
          />

        </div>

        <div className="overall-card">

          <h2>Overall Performance</h2>

          <h1>

            {report.overall || 0}%

          </h1>

          <h3>

            Level : {report.level}

          </h3>

          <p>

            {report.recommendation}

          </p>

        </div>

        <div className="buttons">

          <button
            className="btn-back"
            onClick={() => navigate("/dashboard")}
          >

            Dashboard

          </button>

          <button
            className="btn-next"
            onClick={() => navigate("/report")}
          >

            View Full Report →

          </button>

        </div>

      </div>

    </div>

  );

}

export default Evaluation;