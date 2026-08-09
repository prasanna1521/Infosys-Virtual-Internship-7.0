
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import "../styles/LanguageSelection.css";

function LanguageSelection() {

  const navigate = useNavigate();

  // ==========================================
  // GET PREVIOUSLY SELECTED LANGUAGE
  // ==========================================

  const [preferredLanguage, setPreferredLanguage] =
    useState(
      localStorage.getItem("preferredLanguage") ||
      "English"
    );

  // ==========================================
  // SAVE LANGUAGE
  // ==========================================

  const handleSave = () => {

    // Save selected language
    localStorage.setItem(
      "preferredLanguage",
      preferredLanguage
    );

    // Remove previously selected lesson.
    // This prevents a Telugu/Hindi lesson ID
    // from being opened after changing language.
    localStorage.removeItem(
      "selectedLesson"
    );

    // Go to Speaking Practice
    navigate("/speaking-practice");
  };

  return (

    <div className="language-page">

      <div className="language-card">

        {/* =====================================
            HEADER
        ====================================== */}

        <h1>
          🌍 Choose Your Preferred Language
        </h1>

        <p>
          Choose the language you want to use
          for your speaking practice.
        </p>

        {/* =====================================
            LANGUAGE SELECT
        ====================================== */}

        <div className="input-group">

          <label>
            Preferred Language
          </label>

          <select
            value={preferredLanguage}
            onChange={(e) =>
              setPreferredLanguage(
                e.target.value
              )
            }
          >

            <option value="English">
              English
            </option>

            <option value="Telugu">
              Telugu
            </option>

            <option value="Hindi">
              Hindi
            </option>

          </select>

        </div>

        {/* =====================================
            START BUTTON
        ====================================== */}

        <button
          className="save-btn"
          onClick={handleSave}
        >
          🚀 Start Speaking
        </button>

      </div>

    </div>
  );
}

export default LanguageSelection;
