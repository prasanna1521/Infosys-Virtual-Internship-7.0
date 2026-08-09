import React from "react";
import { useNavigate } from "react-router-dom";

import "../styles/AIFeedback.css";

function AIFeedback() {

  const navigate = useNavigate();

  // =====================================================
  // GET EVALUATION REPORT
  // =====================================================

  const evaluationReport =
    JSON.parse(
      localStorage.getItem("evaluationReport")
    ) || {};

  // =====================================================
  // GET PRONUNCIATION REPORT
  // =====================================================

  const pronunciationReport =
    JSON.parse(
      localStorage.getItem("pronunciationReport")
    ) || {};

  // =====================================================
  // SUPPORT MULTIPLE POSSIBLE FIELD NAMES
  // =====================================================

  const transcript =
    pronunciationReport.transcript ||
    pronunciationReport.text ||
    pronunciationReport.recognizedText ||
    evaluationReport.transcript ||
    "";

  const pronunciation =
    Number(
      pronunciationReport.pronunciation ??
      pronunciationReport.pronunciationScore ??
      evaluationReport.pronunciation ??
      evaluationReport.pronunciationScore ??
      0
    );

  const fluency =
    Number(
      pronunciationReport.fluency ??
      pronunciationReport.fluencyScore ??
      evaluationReport.fluency ??
      evaluationReport.fluencyScore ??
      0
    );

  const confidence =
    Number(
      pronunciationReport.confidence ??
      pronunciationReport.confidenceScore ??
      evaluationReport.confidence ??
      evaluationReport.confidenceScore ??
      0
    );

  // =====================================================
  // OTHER EVALUATION SCORES
  // =====================================================

  const reading =
    Number(evaluationReport.reading || 0);

  const writing =
    Number(evaluationReport.writing || 0);

  const speaking =
    Number(evaluationReport.speaking || 0);

  const quiz =
    Number(evaluationReport.quiz || 0);

  const overall =
    Number(
      evaluationReport.overall ||
      Math.round(
        (
          pronunciation +
          fluency +
          confidence
        ) / 3
      )
    );

  // =====================================================
  // STRENGTHS
  // =====================================================

  const strengths = [];

  const improvements = [];

  if (pronunciation >= 80) {

    strengths.push(
      "Excellent Pronunciation"
    );

  } else {

    improvements.push(
      "Practice pronunciation slowly and clearly."
    );

  }

  if (fluency >= 80) {

    strengths.push(
      "Very Good Speaking Fluency"
    );

  } else {

    improvements.push(
      "Practice speaking continuously without long pauses."
    );

  }

  if (confidence >= 80) {

    strengths.push(
      "Excellent Speaking Confidence"
    );

  } else {

    improvements.push(
      "Speak aloud every day to improve confidence."
    );

  }

  if (reading >= 80) {

    strengths.push(
      "Excellent Reading Skills"
    );

  }

  if (writing >= 80) {

    strengths.push(
      "Very Good Writing Ability"
    );

  }

  if (speaking >= 80) {

    strengths.push(
      "Confident Speaking"
    );

  }

  if (quiz >= 80) {

    strengths.push(
      "Strong Subject Knowledge"
    );

  }

  // =====================================================
  // AI RECOMMENDATION
  // =====================================================

  const recommendation =
    evaluationReport.recommendation ||
    pronunciationReport.recommendation ||
    (
      pronunciation >= 80 &&
      fluency >= 80 &&
      confidence >= 80

        ? "Excellent work! Continue practicing regularly to maintain your speaking skills."

        : pronunciation < 60

        ? "Focus more on pronunciation. Read words slowly and clearly."

        : fluency < 60

        ? "Practice speaking complete sentences without stopping frequently."

        : confidence < 60

        ? "Practice speaking aloud every day to build confidence."

        : "Keep practicing regularly. Your speaking skills are improving."
    );

  // =====================================================
  // DISPLAY SCORE
  // =====================================================

  const ScoreCard = ({
    icon,
    title,
    score
  }) => {

    return (

      <div className="pronunciation-score-card">

        <div className="score-icon">
          {icon}
        </div>

        <h3>
          {title}
        </h3>

        <div className="score-value">
          {Math.min(
            100,
            Math.max(
              0,
              score
            )
          )}%
        </div>

      </div>

    );

  };

  // =====================================================
  // PAGE
  // =====================================================

  return (

    <div className="feedback-page">

      <div className="feedback-card">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="feedback-header">

          <h1>
            🤖 AI Pronunciation Feedback
          </h1>

          <p>
            Personalized analysis of your speaking performance
          </p>

        </div>


        {/* =================================================
            TRANSCRIPT
        ================================================= */}

        <div className="section transcript-section">

          <h2>
            📝 Transcript
          </h2>

          <div className="transcript-box">

            {transcript
              ? transcript
              : "No speech transcript available yet."
            }

          </div>

        </div>


        {/* =================================================
            PRONUNCIATION SCORES
        ================================================= */}

        <div className="section">

          <h2>
            🎤 Speaking Analysis
          </h2>

          <div className="pronunciation-score-grid">

            <ScoreCard
              icon="🎯"
              title="Pronunciation Score"
              score={pronunciation}
            />

            <ScoreCard
              icon="🗣"
              title="Fluency"
              score={fluency}
            />

            <ScoreCard
              icon="💪"
              title="Confidence"
              score={confidence}
            />

          </div>

        </div>


        {/* =================================================
            AI SUGGESTIONS
        ================================================= */}

        <div className="section">

          <h2>
            💡 AI Suggestions
          </h2>

          <ul className="suggestion-list">

            {pronunciation < 80 && (

              <li>
                ✔ Try reading slower for higher pronunciation accuracy.
              </li>

            )}

            {fluency < 80 && (

              <li>
                ✔ Practice speaking complete sentences without long pauses.
              </li>

            )}

            {confidence < 80 && (

              <li>
                ✔ Speak aloud every day to improve your confidence.
              </li>

            )}

            {pronunciation >= 80 &&
             fluency >= 80 &&
             confidence >= 80 && (

              <li>
                ✔ Excellent speaking performance! Keep practicing regularly.
              </li>

            )}

            <li>
              ✔ Focus on clear word endings.
            </li>

          </ul>

        </div>


        {/* =================================================
            STRENGTHS
        ================================================= */}

        <div className="section">

          <h2>
            🌟 Your Strengths
          </h2>

          <ul>

            {strengths.length === 0 ? (

              <li>
                Keep practicing consistently.
              </li>

            ) : (

              strengths.map(
                (item, index) => (

                  <li key={index}>
                    ✅ {item}
                  </li>

                )
              )

            )}

          </ul>

        </div>


        {/* =================================================
            AREAS TO IMPROVE
        ================================================= */}

        <div className="section">

          <h2>
            📈 Areas to Improve
          </h2>

          <ul>

            {improvements.length === 0 ? (

              <li>
                🎉 No major improvements needed. Excellent work!
              </li>

            ) : (

              improvements.map(
                (item, index) => (

                  <li key={index}>
                    🔹 {item}
                  </li>

                )
              )

            )}

          </ul>

        </div>


        {/* =================================================
            AI RECOMMENDATION
        ================================================= */}

        <div className="section recommendation">

          <h2>
            🎯 AI Recommendation
          </h2>

          <p>
            {recommendation}
          </p>

        </div>


        {/* =================================================
            OVERALL SCORE
        ================================================= */}

        <div className="section overall-section">

          <h2>
            🏆 Overall Speaking Score
          </h2>

          <div className="overall-score">

            {Math.min(
              100,
              Math.max(
                0,
                overall
              )
            )}%

          </div>

        </div>


        {/* =================================================
            NEXT LESSONS
        ================================================= */}

        <div className="section">

          <h2>
            📚 Recommended Next Lessons
          </h2>

          <ul>

            {overall >= 80 ? (

              <>
                <li>Advanced Speaking Practice</li>
                <li>Story Comprehension</li>
                <li>Group Discussion</li>
                <li>Interview Preparation</li>
                <li>Advanced Communication</li>
              </>

            ) : overall >= 60 ? (

              <>
                <li>Grammar Basics</li>
                <li>Vocabulary Builder</li>
                <li>Reading Practice</li>
                <li>Speaking Practice</li>
                <li>Paragraph Writing</li>
              </>

            ) : (

              <>
                <li>Alphabet Basics</li>
                <li>Greetings</li>
                <li>Numbers</li>
                <li>Simple Words</li>
                <li>Basic Sentences</li>
              </>

            )}

          </ul>

        </div>


        {/* =================================================
            FINISH
        ================================================= */}

        <button
          className="finish-btn"
          onClick={() =>
            navigate("/dashboard")
          }
        >

          🏠 Finish Learning

        </button>

      </div>

    </div>

  );

}

export default AIFeedback;