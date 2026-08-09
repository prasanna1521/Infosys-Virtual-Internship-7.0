import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateRecommendation } from "../utils/recommendationEngine";
import { comprehensionQuestions } from "../data/comprehensionQuestions";

import WritingSpace from "./WritingSpace";
import AudioRecorder from "./AudioRecorder";

import "../styles/Assessment.css";

function Assessment() {

  const navigate = useNavigate();

  const questions = [
    {
      question: "Apple starts with?",
      options: ["A", "B", "C"],
      answer: "A",
    },
    {
      question: "Sun rises in?",
      options: ["East", "West", "North"],
      answer: "East",
    },
    {
      question: "Cat is a?",
      options: ["Animal", "Fruit", "Vehicle"],
      answer: "Animal",
    },
  ];

  const [answers, setAnswers] = useState({});
  const [writing, setWriting] = useState("");
  const [comprehensionAnswers, setComprehensionAnswers] = useState({});
  const [audioBlob, setAudioBlob] = useState(null);

  const submitAssessment = () => {

    // =====================
    // Reading Score
    // =====================

    let readingCorrect = 0;

    questions.forEach((q, index) => {
      if (answers[index] === q.answer) {
        readingCorrect++;
      }
    });

    const reading =
      Math.round(
        (readingCorrect / questions.length) * 100
      );

    // =====================
    // Writing Score
    // =====================

    const words = writing
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;

    let writingScore = 0;

    if (words >= 5) writingScore = 40;
    if (words >= 10) writingScore = 60;
    if (words >= 20) writingScore = 80;
    if (words >= 30) writingScore = 100;

    // =====================
    // Speaking Score
    // =====================

    const speakingScore = audioBlob ? 100 : 0;

    // =====================
    // Comprehension
    // =====================

    let comprehensionCorrect = 0;

    comprehensionQuestions.forEach((q, index) => {

      if (comprehensionAnswers[index] === q.answer) {

        comprehensionCorrect++;

      }

    });

    const comprehension =
      Math.round(
        (
          comprehensionCorrect /
          comprehensionQuestions.length
        ) * 100
      );

    // =====================
    // Recommendation
    // =====================

    const recommendation =
      generateRecommendation({

        reading,

        writing: writingScore,

        vocabulary: comprehension,

        grammar: reading,

      });

    // =====================
    // Overall Score
    // =====================

    const overall =
      Math.round(

        (
          reading +
          writingScore +
          speakingScore +
          comprehension

        ) / 4

      );

    // =====================
    // Save Individual Scores
    // =====================

    localStorage.setItem(
      "readingScore",
      reading
    );

    localStorage.setItem(
      "writingScore",
      writingScore
    );

    localStorage.setItem(
      "speakingScore",
      speakingScore
    );

    localStorage.setItem(
      "quizScore",
      comprehensionCorrect
    );

    localStorage.setItem(
      "totalQuiz",
      comprehensionQuestions.length
    );

    // =====================
    // Save Report
    // =====================

    const report = {

      reading,

      writing: writingScore,

      speaking: speakingScore,

      quiz: comprehension,

      overall,

      level: recommendation.level,

      weakSkill: recommendation.weakSkill,

      lessons:
        recommendation.lessons || [],

      recommendation:
        recommendation.lessons?.join(", ") ||
        "Practice daily.",

      date: new Date().toLocaleString(),

    };

    localStorage.setItem(
      "skillReport",
      JSON.stringify(report)
    );

    localStorage.setItem(
      "evaluationReport",
      JSON.stringify(report)
    );

    navigate("/generate-report");

  };

  return (

    <div className="assessment-container">

      <h1 className="assessment-title">
        AI Literacy Assessment
      </h1>

      {/* Reading */}

      <div className="section-card">

        <h2>Reading Assessment</h2>

        {

          questions.map((q, index) => (

            <div
              className="question-box"
              key={index}
            >

              <p>

                {index + 1}. {q.question}

              </p>

              <div className="options">

                {

                  q.options.map((option) => (

                    <label
                      key={option}
                      className="option"
                    >

                      <input

                        type="radio"

                        name={`reading${index}`}

                        value={option}

                        onChange={() =>
                          setAnswers({
                            ...answers,
                            [index]: option,
                          })
                        }

                      />

                      {option}

                    </label>

                  ))

                }

              </div>

            </div>

          ))

        }

      </div>

      {/* Comprehension */}

      <div className="section-card">

        <h2>Comprehension Assessment</h2>

        {

          comprehensionQuestions.map(

            (item, index) => (

              <div
                className="question-box"
                key={item.id}
              >

                <div className="passage">

                  {item.passage}

                </div>

                <p>

                  {index + 1}. {item.question}

                </p>

                <div className="options">

                  {

                    item.options.map(

                      (option) => (

                        <label
                          key={option}
                          className="option"
                        >

                          <input

                            type="radio"

                            name={`comp${index}`}

                            value={option}

                            onChange={() =>
                              setComprehensionAnswers({

                                ...comprehensionAnswers,

                                [index]: option,

                              })
                            }

                          />

                          {option}

                        </label>

                      )

                    )

                  }

                </div>

              </div>

            )

          )

        }

      </div>

      {/* Speaking */}

      <div className="section-card">

        <h2>Speaking Assessment</h2>

        <AudioRecorder

          audioPrompt="Introduce yourself using simple English."

          onRecordingComplete={(blob) =>
            setAudioBlob(blob)
          }

        />

      </div>

      {/* Writing */}

      <div className="section-card">

        <h2>Writing Assessment</h2>

        <WritingSpace

          writingInputPrompt="Write a few sentences about your school."

          onWritingSubmit={(text) =>
            setWriting(text)
          }

        />

      </div>

      <button

        className="submit-btn"

        onClick={submitAssessment}

      >

        Generate AI Report

      </button>

    </div>

  );

}

export default Assessment;