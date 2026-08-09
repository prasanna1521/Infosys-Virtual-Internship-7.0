import React, { useState } from "react";
import "../styles/WritingSpace.css";

const WritingSpace = ({ writingInputPrompt, onWritingSubmit }) => {
  const [text, setText] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const characterLimit = 500;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) {
      alert("Please write your answer before submitting.");
      return;
    }

    setIsSubmitted(true);

    if (onWritingSubmit) {
      onWritingSubmit(text);
    }
  };

  return (
    <div className="writing-space-container">

      <h3 className="writing-title">
        📝 Writing Task
      </h3>

      <p className="writing-prompt">
        {writingInputPrompt}
      </p>

      <form onSubmit={handleSubmit}>

        <textarea
          rows="6"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setIsSubmitted(false);
          }}
          placeholder="Write your answer here in English..."
          disabled={isSubmitted}
          maxLength={characterLimit}
          className="writing-textarea"
        />

        <div className="writing-footer">

          <span
            className={`character-count ${
              text.length >= characterLimit * 0.9
                ? "limit-near"
                : ""
            }`}
          >
            {!isSubmitted &&
              `${text.length} / ${characterLimit} Characters`}
          </span>

          <button
            type="submit"
            disabled={isSubmitted || !text.trim()}
            className="submit-writing-btn"
            style={{
              backgroundColor: isSubmitted
                ? "#6b7280"
                : "#10b981",
              cursor: isSubmitted
                ? "not-allowed"
                : "pointer",
            }}
          >
            {isSubmitted
              ? "✓ Submitted"
              : "Submit Writing"}
          </button>

        </div>

      </form>

      {isSubmitted && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            background: "#ecfdf5",
            border: "1px solid #10b981",
            borderRadius: "10px",
            color: "#065f46",
            fontWeight: "600",
            textAlign: "center",
          }}
        >
          ✅ Your writing task has been submitted successfully!
        </div>
      )}

    </div>
  );
};

export default WritingSpace;