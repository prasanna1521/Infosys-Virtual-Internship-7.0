import React, { useState } from "react";
import "../styles/QuizCard.css";

function QuizCard({ question, options = [], answer, onNext }) {
  const [selected, setSelected] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const checkAnswer = () => {
    if (!selected) return;
    setSubmitted(true);
  };

  return (
    <div className="quiz-card">
      <h2>{question}</h2>

      <div className="options">
        {options.map((option, index) => (
          <button
            key={index}
            className={
              selected === option
                ? "option selected"
                : "option"
            }
            onClick={() => setSelected(option)}
          >
            {option}
          </button>
        ))}
      </div>

      {!submitted ? (
        <button
          className="submit-btn"
          onClick={checkAnswer}
        >
          Submit
        </button>
      ) : (
        <>
          <h3>
            {selected === answer
              ? "✅ Correct"
              : "❌ Wrong"}
          </h3>

          <p>
            Correct Answer :
            <strong> {answer}</strong>
          </p>

          <button
            className="next-btn"
            onClick={onNext}
          >
            Next Question
          </button>
        </>
      )}
    </div>
  );
}

export default QuizCard;