import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/SkillReport.css";

function SkillReport() {

  const navigate = useNavigate();

  const data = JSON.parse(
    localStorage.getItem("skillReport")
  );

  if (!data) {

    return (

      <div>

        <h2>No Assessment Found</h2>

      </div>

    );

  }

  const weakSkill =

    data.reading <= data.writing &&
    data.reading <= data.comprehension

      ? "Reading"

      : data.writing <= data.comprehension

      ? "Writing"

      : "Comprehension";

  return (

    <div className="report-page">

      <h1>🤖 AI Skill Report</h1>

      <div className="report-card">

        <h2>Reading</h2>

        <h3>{data.reading}%</h3>

      </div>

      <div className="report-card">

        <h2>Writing</h2>

        <h3>{data.writing}%</h3>

      </div>

      <div className="report-card">

        <h2>Comprehension</h2>

        <h3>{data.comprehension}%</h3>

      </div>

      <div className="report-card">

        <h2>Overall Level</h2>

        <h3>{data.level}</h3>

      </div>

      <div className="report-card">

        <h2>Weak Skill</h2>

        <h3>{weakSkill}</h3>

      </div>

      <div className="report-card">

        <h2>AI Observation</h2>

        <p>

          Your strongest area is improving well.

          Focus more on

          <b> {weakSkill}</b>

          to become a confident learner.

        </p>

      </div>

      <button

        onClick={() => navigate("/dashboard")}

      >

        Continue Learning

      </button>

    </div>

  );

}

export default SkillReport;