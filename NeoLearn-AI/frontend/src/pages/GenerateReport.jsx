import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/GenerateReport.css";

function GenerateReport() {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const generateReport = () => {

    setLoading(true);

    setTimeout(() => {

      // =========================
      // Get Scores from LocalStorage
      // =========================

      const readingScore = Number(
        localStorage.getItem("readingScore") || 0
      );

      const writingScore = Number(
        localStorage.getItem("writingScore") || 0
      );

      const speakingScore = Number(
        localStorage.getItem("speakingScore") || 0
      );

      const quizScore = Number(
        localStorage.getItem("quizScore") || 0
      );

      const totalQuiz = Number(
        localStorage.getItem("totalQuiz") || 5
      );

      // =========================
      // Quiz Percentage
      // =========================

      const quizPercentage =
        totalQuiz > 0
          ? Math.round((quizScore / totalQuiz) * 100)
          : 0;

      // =========================
      // Overall Percentage
      // =========================

      const overall = Math.round(

        (
          readingScore +
          writingScore +
          speakingScore +
          quizPercentage

        ) / 4

      );

      // =========================
      // AI Level
      // =========================

      let level = "";

      let recommendation = "";

      if (overall === 0) {

        level = "Not Attempted";

        recommendation =
          "You have not attempted the assessment. Please answer all questions to receive an AI evaluation.";

      }

      else if (overall < 40) {

        level = "Beginner";

        recommendation =
          "Revise Alphabet, Greetings and Basic Vocabulary lessons.";

      }

      else if (overall < 60) {

        level = "Elementary";

        recommendation =
          "Practice Reading and Writing every day.";

      }

      else if (overall < 80) {

        level = "Intermediate";

        recommendation =
          "Good performance. Continue improving Grammar and Speaking.";

      }

      else {

        level = "Advanced";

        recommendation =
          "Excellent work! Continue with Advanced English Lessons.";

      }

      // =========================
      // Save Report
      // =========================

      const report = {

        reading: readingScore,

        writing: writingScore,

        speaking: speakingScore,

        quiz: quizPercentage,

        overall,

        level,

        recommendation,

        date: new Date().toLocaleString()

      };

      localStorage.setItem(

        "evaluationReport",

        JSON.stringify(report)

      );

      setLoading(false);

      navigate("/evaluation");

    }, 2000);

  };

  return (

    <div className="report-container">

      <div className="report-card">

        <h1>📊 AI Report Generator</h1>

        <p>

          NeoLearn AI analyzes your Reading,
          Writing, Speaking and Quiz performance.

        </p>

        <div className="features">

          <div className="feature">
            📖 Reading Analysis
          </div>

          <div className="feature">
            ✍ Writing Analysis
          </div>

          <div className="feature">
            🎤 Speaking Analysis
          </div>

          <div className="feature">
            📝 Quiz Evaluation
          </div>

          <div className="feature">
            🤖 AI Recommendation
          </div>

        </div>

        <button

          className="generate-btn"

          onClick={generateReport}

          disabled={loading}

        >

          {

            loading

              ? "Generating AI Report..."

              : "Generate AI Report"

          }

        </button>

      </div>

    </div>

  );

}

export default GenerateReport;