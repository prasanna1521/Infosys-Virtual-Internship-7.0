import React from "react";

function PronunciationCard({
  transcript = "",
  pronunciationScore = 0,
  fluency = 0,
  confidence = 0,
  suggestions = [],
}) {

  // --------------------------------------------------
  // Calculate a useful pronunciation score
  // --------------------------------------------------

  let finalPronunciationScore = Number(pronunciationScore) || 0;

  /*
   * If pronunciationScore is not coming from the
   * backend/AI, use confidence as a fallback.
   *
   * This prevents Pronunciation Score from always
   * showing 0%.
   */
  if (finalPronunciationScore <= 0 && Number(confidence) > 0) {
    finalPronunciationScore = Number(confidence);
  }

  // Make sure score stays between 0 and 100
  finalPronunciationScore = Math.max(
    0,
    Math.min(100, Math.round(finalPronunciationScore))
  );

  const finalFluency = Math.max(
    0,
    Math.min(100, Math.round(Number(fluency) || 0))
  );

  const finalConfidence = Math.max(
    0,
    Math.min(100, Math.round(Number(confidence) || 0))
  );

  // --------------------------------------------------
  // Suggestions
  // --------------------------------------------------

  const defaultSuggestions = [
    "Try reading slower for higher accuracy.",
    "Focus on clear word endings.",
    "Speak each word clearly and confidently.",
  ];

  const finalSuggestions =
    suggestions && suggestions.length > 0
      ? suggestions
      : transcript
      ? defaultSuggestions
      : [];

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <div className="pronunciation-card">

      {/* HEADER */}

      <h2>
        🤖 AI Pronunciation Feedback
      </h2>


      {/* TRANSCRIPT */}

      <div className="feedback-item">

        <h4>
          📝 Transcript
        </h4>

        <div className="feedback-box">

          {transcript ? (
            transcript
          ) : (
            <span className="placeholder">
              Record your voice to see the transcript.
            </span>
          )}

        </div>

      </div>


      {/* PRONUNCIATION */}

      <div className="feedback-item">

        <h4>
          🎯 Pronunciation Score
        </h4>

        <div className="progress">

          <div
            className="progress-fill pronunciation-progress"
            style={{
              width: `${finalPronunciationScore}%`,
            }}
          ></div>

        </div>

        <span className="score-number">
          {finalPronunciationScore}%
        </span>

      </div>


      {/* FLUENCY */}

      <div className="feedback-item">

        <h4>
          🗣 Fluency
        </h4>

        <div className="progress">

          <div
            className="progress-fill"
            style={{
              width: `${finalFluency}%`,
            }}
          ></div>

        </div>

        <span className="score-number">
          {finalFluency}%
        </span>

      </div>


      {/* CONFIDENCE */}

      <div className="feedback-item">

        <h4>
          💪 Confidence
        </h4>

        <div className="progress">

          <div
            className="progress-fill"
            style={{
              width: `${finalConfidence}%`,
            }}
          ></div>

        </div>

        <span className="score-number">
          {finalConfidence}%
        </span>

      </div>


      {/* AI SUGGESTIONS */}

      <div className="feedback-item">

        <h4>
          💡 AI Suggestions
        </h4>

        {finalSuggestions.length > 0 ? (

          <ul>

            {finalSuggestions.map(
              (item, index) => (

                <li key={index}>
                  ✔ {item}
                </li>

              )
            )}

          </ul>

        ) : (

          <p className="placeholder">
            Complete a recording to receive AI suggestions.
          </p>

        )}

      </div>

    </div>
  );
}

export default PronunciationCard;