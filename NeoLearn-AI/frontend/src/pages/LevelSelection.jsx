import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/LevelSelection.css";

function LevelSelection() {

  const navigate = useNavigate();
  const [level, setLevel] = useState("");

  const handleContinue = () => {

    if (!level) {
      alert("Please select a level.");
      return;
    }

    localStorage.setItem("level", level);

    navigate("/assessment");

  };

  return (

<div className="level-page">

<div className="level-card">

<h1>Select Learning Level</h1>

<p>Choose the level that matches your skills.</p>

<div className="level-options">

<div
className={level==="Beginner"?"level-box active":"level-box"}
onClick={()=>setLevel("Beginner")}
>

📘

<h3>Beginner</h3>

</div>

<div
className={level==="Intermediate"?"level-box active":"level-box"}
onClick={()=>setLevel("Intermediate")}
>

📙

<h3>Intermediate</h3>

</div>

<div
className={level==="Advanced"?"level-box active":"level-box"}
onClick={()=>setLevel("Advanced")}
>

📕
<h3>Advanced</h3>

</div>

</div>

<button onClick={handleContinue}>

Continue

</button>

</div>

</div>

  );

}

export default LevelSelection;