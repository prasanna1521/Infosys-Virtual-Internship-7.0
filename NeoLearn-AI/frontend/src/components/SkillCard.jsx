import React from "react";
import "../styles/SkillCard.css";

function SkillCard({
  skill,
  level
}) {

  return (

    <div className="skill-card">

      <h3>{skill}</h3>

      <h1>{level}%</h1>

      <div className="skill-progress">

        <div
          className="skill-fill"
          style={{
            width: `${level}%`
          }}
        >
        </div>

      </div>

    </div>

  );

}

export default SkillCard;