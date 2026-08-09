import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/LanguageSelection.css";

function LanguageSelection() {

  const navigate = useNavigate();
  const [language, setLanguage] = useState("");

  const handleContinue = () => {
    if (!language) {
      alert("Please select a language.");
      return;
    }

    localStorage.setItem("language", language);
    navigate("/level");
  };

  return (
    <div className="language-page">

      <div className="language-card">

        <h1>Select Your Language</h1>

        <p>Choose your preferred language to begin learning.</p>

        <div className="language-options">

          <div
            className={language === "English" ? "option active" : "option"}
            onClick={() => setLanguage("English")}
          >
            🇬🇧
            <h3>English</h3>
          </div>

          <div
            className={language === "Telugu" ? "option active" : "option"}
            onClick={() => setLanguage("Telugu")}
          >
            🇮🇳
            <h3>Telugu</h3>
          </div>

          <div
            className={language === "Hindi" ? "option active" : "option"}
            onClick={() => setLanguage("Hindi")}
          >
            🇮🇳
            <h3>Hindi</h3>
          </div>

        </div>

        <button onClick={handleContinue}>
          Continue
        </button>

      </div>

    </div>
  );
}

export default LanguageSelection;