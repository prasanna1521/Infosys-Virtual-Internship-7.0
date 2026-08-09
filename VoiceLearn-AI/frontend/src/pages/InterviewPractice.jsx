
import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  generateInterviewQuestion,
  evaluateInterviewAnswer,
  generateInterviewReport,
} from "../services/geminiService";

import "../styles/InterviewPractice.css";

function InterviewPractice() {
  const navigate = useNavigate();

  // =====================================================
  // INTERVIEW STATE
  // =====================================================

  const [currentQuestion, setCurrentQuestion] = useState("");
  const [questionNumber, setQuestionNumber] = useState(1);
  const [previousQuestions, setPreviousQuestions] = useState([]);

  const [answer, setAnswer] = useState("");

  const [isRecording, setIsRecording] = useState(false);
  const [recordingStatus, setRecordingStatus] = useState("");

  const [isGeneratingQuestion, setIsGeneratingQuestion] =
    useState(false);

  const [isEvaluating, setIsEvaluating] = useState(false);

  const [evaluation, setEvaluation] = useState(null);
  const [evaluations, setEvaluations] = useState([]);

  const [interviewFinished, setInterviewFinished] =
    useState(false);

  const [finalReport, setFinalReport] = useState(null);

  const recognitionRef = useRef(null);

  // =====================================================
  // NUMBER OF QUESTIONS
  // =====================================================

  const TOTAL_QUESTIONS = 6;

  // =====================================================
  // LOAD FIRST QUESTION
  // =====================================================

  useEffect(() => {
    loadFirstQuestion();

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (error) {
          console.log("Recognition cleanup:", error);
        }
      }
    };
  }, []);

  // =====================================================
  // GENERATE FIRST QUESTION
  // =====================================================

  const loadFirstQuestion = async () => {
    setIsGeneratingQuestion(true);

    try {
      const question = await generateInterviewQuestion({
        questionNumber: 1,
        previousQuestions: [],
        previousAnswer: "",
      });

      setCurrentQuestion(
        question || "Tell me about yourself."
      );

      setPreviousQuestions([
        question || "Tell me about yourself.",
      ]);
    } catch (error) {
      console.error(
        "First question error:",
        error
      );

      const fallbackQuestion =
        "Tell me about yourself.";

      setCurrentQuestion(fallbackQuestion);
      setPreviousQuestions([
        fallbackQuestion,
      ]);
    } finally {
      setIsGeneratingQuestion(false);
    }
  };

  // =====================================================
  // START RECORDING
  // =====================================================

  const startRecording = () => {
    setAnswer("");

    setRecordingStatus(
      "🎤 Listening... Please speak your answer."
    );

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Speech recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge."
      );

      setRecordingStatus(
        "❌ Speech recognition is not supported."
      );

      return;
    }

    try {
      const recognition =
        new SpeechRecognition();

      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onstart = () => {
        setIsRecording(true);

        setRecordingStatus(
          "🎤 Listening... Speak your answer."
        );
      };

      recognition.onresult = (event) => {
        let transcript = "";

        for (
          let i = 0;
          i < event.results.length;
          i++
        ) {
          transcript +=
            event.results[i][0].transcript + " ";
        }

        setAnswer(
          transcript.trim()
        );
      };

      recognition.onerror = (event) => {
        console.error(
          "Speech recognition error:",
          event.error
        );

        setIsRecording(false);

        if (event.error === "not-allowed") {
          setRecordingStatus(
            "❌ Microphone permission denied."
          );
        } else if (
          event.error === "no-speech"
        ) {
          setRecordingStatus(
            "⚠️ No speech detected. Please try again."
          );
        } else if (
          event.error === "audio-capture"
        ) {
          setRecordingStatus(
            "❌ Microphone could not be accessed."
          );
        } else {
          setRecordingStatus(
            `❌ Error: ${event.error}`
          );
        }
      };

      recognition.onend = () => {
        setIsRecording(false);

        setRecordingStatus(
          "✅ Recording stopped."
        );
      };

      recognitionRef.current = recognition;

      recognition.start();
    } catch (error) {
      console.error(
        "Could not start recording:",
        error
      );

      setIsRecording(false);

      setRecordingStatus(
        "❌ Could not start recording."
      );
    }
  };

  // =====================================================
  // STOP RECORDING
  // =====================================================

  const stopRecording = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (error) {
        console.log(
          "Stop recording error:",
          error
        );
      }
    }

    setIsRecording(false);

    setRecordingStatus(
      "✅ Recording stopped."
    );
  };

  // =====================================================
  // SUBMIT ANSWER FOR AI EVALUATION
  // =====================================================

  const submitAnswer = async () => {
    if (!answer.trim()) {
      alert(
        "🎤 Please record your answer before submitting."
      );

      return;
    }

    if (isRecording) {
      stopRecording();
    }

    setIsEvaluating(true);

    try {
      const result =
        await evaluateInterviewAnswer({
          question: currentQuestion,
          answer: answer.trim(),
        });

      if (!result) {
        throw new Error(
          "AI returned an empty evaluation."
        );
      }

      setEvaluation(result);

      const newEvaluation = {
        question: currentQuestion,
        answer: answer.trim(),
        ...result,
      };

      setEvaluations((previous) => [
        ...previous,
        newEvaluation,
      ]);
    } catch (error) {
      console.error(
        "Evaluation error:",
        error
      );

      alert(
        "Unable to evaluate your answer. Please try again."
      );
    } finally {
      setIsEvaluating(false);
    }
  };

  // =====================================================
  // NEXT QUESTION / FINISH INTERVIEW
  // =====================================================

  const nextQuestion = async () => {
    if (!evaluation) {
      alert(
        "Please submit your answer first."
      );

      return;
    }

    // ---------------------------------------------------
    // IMPORTANT:
    // Include the current evaluation immediately.
    // This fixes the last-answer report bug.
    // ---------------------------------------------------

    const currentEvaluation = {
      question: currentQuestion,
      answer: answer.trim(),
      ...evaluation,
    };

    const allEvaluations = [
      ...evaluations,
      currentEvaluation,
    ];

    // ===================================================
    // FINISH INTERVIEW
    // ===================================================

    if (
      questionNumber >= TOTAL_QUESTIONS
    ) {
      setIsGeneratingQuestion(true);

      try {
        const report =
          await generateInterviewReport({
            evaluations: allEvaluations,
          });

        setFinalReport(
          report || {
            overall: 0,
            summary:
              "Interview completed successfully.",
            strengths: [],
            weaknesses: [],
            recommendation:
              "Continue practicing interview questions regularly.",
          }
        );

        setEvaluations(
          allEvaluations
        );

        setInterviewFinished(true);
      } catch (error) {
        console.error(
          "Final report error:",
          error
        );

        alert(
          "Unable to generate the final interview report. Please try again."
        );
      } finally {
        setIsGeneratingQuestion(false);
      }

      return;
    }

    // ===================================================
    // GENERATE NEXT QUESTION
    // ===================================================

    setIsGeneratingQuestion(true);

    setAnswer("");
    setEvaluation(null);
    setRecordingStatus("");

    // Store the current evaluation
    setEvaluations(
      allEvaluations
    );

    const nextNumber =
      questionNumber + 1;

    try {
      const question =
        await generateInterviewQuestion({
          questionNumber: nextNumber,
          previousQuestions:
            previousQuestions,
          previousAnswer:
            answer.trim(),
        });

      const nextQuestionText =
        question ||
        `Tell me about your experience and skills.`;

      setCurrentQuestion(
        nextQuestionText
      );

      setPreviousQuestions([
        ...previousQuestions,
        nextQuestionText,
      ]);

      setQuestionNumber(
        nextNumber
      );
    } catch (error) {
      console.error(
        "Next question error:",
        error
      );

      alert(
        "Unable to generate the next question. Please try again."
      );
    } finally {
      setIsGeneratingQuestion(false);
    }
  };

  // =====================================================
  // RETRY CURRENT ANSWER
  // =====================================================

  const retryAnswer = () => {
    setAnswer("");
    setEvaluation(null);

    setRecordingStatus(
      "🎤 Ready for another attempt."
    );
  };

  // =====================================================
  // SAVE INTERVIEW REPORT
  // =====================================================

  const saveInterviewReport = () => {
    if (finalReport) {
      localStorage.setItem(
        "interviewReport",
        JSON.stringify(finalReport)
      );
    }

    navigate("/dashboard");
  };

  // =====================================================
  // FINAL REPORT PAGE
  // =====================================================

  if (interviewFinished) {
    return (
      <div className="interview-page">

        {/* HEADER */}

        <div className="interview-header">
          <h1>
            🎉 Interview Completed
          </h1>

          <p>
            🤖 AI has evaluated your
            interview performance.
          </p>
        </div>

        {/* FINAL REPORT */}

        <div className="final-report-card">

          {/* OVERALL SCORE */}

          <div className="final-score">
            <span>
              🏆 Overall Score
            </span>

            <strong>
              {finalReport?.overall || 0}%
            </strong>
          </div>

          {/* SUMMARY */}

          <div className="report-section">
            <h2>
              📊 Performance Summary
            </h2>

            <p>
              {finalReport?.summary ||
                "Interview completed successfully."}
            </p>
          </div>

          {/* STRENGTHS */}

          <div className="report-section">
            <h2>
              💪 Your Strengths
            </h2>

            {finalReport?.strengths?.length >
            0 ? (
              <ul>
                {finalReport.strengths.map(
                  (item, index) => (
                    <li key={index}>
                      ✅ {item}
                    </li>
                  )
                )}
              </ul>
            ) : (
              <p>
                Keep practicing to identify
                your strengths.
              </p>
            )}
          </div>

          {/* WEAKNESSES */}

          <div className="report-section">
            <h2>
              📈 Areas to Improve
            </h2>

            {finalReport?.weaknesses?.length >
            0 ? (
              <ul>
                {finalReport.weaknesses.map(
                  (item, index) => (
                    <li key={index}>
                      🔸 {item}
                    </li>
                  )
                )}
              </ul>
            ) : (
              <p>
                Continue practicing for
                better performance.
              </p>
            )}
          </div>

          {/* RECOMMENDATION */}

          <div className="report-section recommendation">
            <h2>
              🤖 AI Recommendation
            </h2>

            <p>
              {finalReport?.recommendation ||
                "Continue practicing interview questions regularly."}
            </p>
          </div>

          {/* BUTTONS */}

          <div className="final-buttons">

            <button
              className="dashboard-btn"
              onClick={
                saveInterviewReport
              }
            >
              🏠 Go to Dashboard
            </button>

            <button
              className="practice-again-btn"
              onClick={() =>
                window.location.reload()
              }
            >
              🔄 Practice Again
            </button>

          </div>

        </div>
      </div>
    );
  }

  // =====================================================
  // MAIN INTERVIEW PAGE
  // =====================================================

  return (
    <div className="interview-page">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="interview-header">
        <h1>
          🤖 AI Interview Practice
        </h1>

        <p>
          Your AI interviewer will ask
          questions and evaluate your
          answers.
        </p>
      </div>

      {/* =================================================
          PROGRESS
      ================================================= */}

      <div className="interview-progress">

        <div>
          Question{" "}
          <strong>
            {questionNumber}
          </strong>{" "}
          of{" "}
          <strong>
            {TOTAL_QUESTIONS}
          </strong>
        </div>

        <div className="interview-progress-bar">

          <div
            className="interview-progress-fill"
            style={{
              width: `${
                (questionNumber /
                  TOTAL_QUESTIONS) *
                100
              }%`,
            }}
          />

        </div>
      </div>

      {/* =================================================
          AI INTERVIEWER
      ================================================= */}

      <div className="interviewer-card">

        <div className="ai-avatar">
          🤖
        </div>

        <div>
          <h3>
            VoiceLearn AI Interviewer
          </h3>

          <span>
            AI Interviewer
          </span>
        </div>

      </div>

      {/* =================================================
          QUESTION
      ================================================= */}

      <div className="question-card">

        <div className="question-label">
          🤖 AI Interviewer asks:
        </div>

        {isGeneratingQuestion ? (
          <div className="loading-question">
            ⏳ AI is preparing your
            question...
          </div>
        ) : (
          <h2>
            {currentQuestion}
          </h2>
        )}

      </div>

      {/* =================================================
          ANSWER AREA
      ================================================= */}

      {!evaluation && (
        <div className="answer-card">

          <h2>
            🎤 Your Answer
          </h2>

          <p className="answer-instruction">
            Click the microphone and
            answer the question naturally.
          </p>

          <div className="recording-area">

            {!isRecording ? (
              <button
                className="record-btn"
                onClick={
                  startRecording
                }
                disabled={
                  isGeneratingQuestion ||
                  isEvaluating
                }
              >
                🔴 Start Recording
              </button>
            ) : (
              <button
                className="stop-recording-btn"
                onClick={
                  stopRecording
                }
              >
                ⏹️ Stop Recording
              </button>
            )}

          </div>

          {/* RECORDING STATUS */}

          {recordingStatus && (
            <div className="recording-status">
              {recordingStatus}
            </div>
          )}

          {/* ANSWER TEXT */}

          <div className="answer-box">

            {answer ? (
              <p>
                {answer}
              </p>
            ) : (
              <span>
                📝 Your spoken answer
                will appear here...
              </span>
            )}

          </div>

          {/* SUBMIT */}

          <button
            className="submit-answer-btn"
            onClick={
              submitAnswer
            }
            disabled={
              !answer.trim() ||
              isEvaluating
            }
          >
            {isEvaluating
              ? "🤖 AI Evaluating..."
              : "📤 Submit Answer"}
          </button>

        </div>
      )}

      {/* =================================================
          AI EVALUATION
      ================================================= */}

      {evaluation && (
        <div className="evaluation-card">

          <div className="evaluation-header">

            <h2>
              🤖 AI Evaluation
            </h2>

            <div className="overall-score">

              <span>
                Overall
              </span>

              <strong>
                {evaluation.overall || 0}%
              </strong>

            </div>

          </div>

          {/* RELEVANCE */}

          <div className="score-item">

            <div className="score-title">

              <span>
                🎯 Relevance
              </span>

              <strong>
                {evaluation.relevance || 0}%
              </strong>

            </div>

            <div className="score-bar">

              <div
                className="score-fill"
                style={{
                  width: `${
                    evaluation.relevance ||
                    0
                  }%`,
                }}
              />

            </div>

          </div>

          {/* COMMUNICATION */}

          <div className="score-item">

            <div className="score-title">

              <span>
                🗣 Communication
              </span>

              <strong>
                {evaluation.communication ||
                  0}%
              </strong>

            </div>

            <div className="score-bar">

              <div
                className="score-fill"
                style={{
                  width: `${
                    evaluation.communication ||
                    0
                  }%`,
                }}
              />

            </div>

          </div>

          {/* CONFIDENCE */}

          <div className="score-item">

            <div className="score-title">

              <span>
                💪 Confidence
              </span>

              <strong>
                {evaluation.confidence ||
                  0}%
              </strong>

            </div>

            <div className="score-bar">

              <div
                className="score-fill"
                style={{
                  width: `${
                    evaluation.confidence ||
                    0
                  }%`,
                }}
              />

            </div>

          </div>

          {/* FLUENCY */}

          <div className="score-item">

            <div className="score-title">

              <span>
                🌊 Fluency
              </span>

              <strong>
                {evaluation.fluency || 0}%
              </strong>

            </div>

            <div className="score-bar">

              <div
                className="score-fill"
                style={{
                  width: `${
                    evaluation.fluency ||
                    0
                  }%`,
                }}
              />

            </div>

          </div>

          {/* FEEDBACK */}

          <div className="ai-feedback-box">

            <h3>
              💡 AI Feedback
            </h3>

            <p>
              {evaluation.feedback ||
                "Good effort. Keep practicing."}
            </p>

          </div>

          {/* STRENGTHS */}

          <div className="evaluation-section">

            <h3>
              💪 Strengths
            </h3>

            {evaluation.strengths?.length >
            0 ? (
              <ul>
                {evaluation.strengths.map(
                  (item, index) => (
                    <li key={index}>
                      ✅ {item}
                    </li>
                  )
                )}
              </ul>
            ) : (
              <p>
                No strengths provided.
              </p>
            )}

          </div>

          {/* IMPROVEMENTS */}

          <div className="evaluation-section">

            <h3>
              📈 Areas to Improve
            </h3>

            {evaluation.improvements?.length >
            0 ? (
              <ul>
                {evaluation.improvements.map(
                  (item, index) => (
                    <li key={index}>
                      🔸 {item}
                    </li>
                  )
                )}
              </ul>
            ) : (
              <p>
                Keep practicing to improve
                your performance.
              </p>
            )}

          </div>

          {/* BUTTONS */}

          <div className="evaluation-buttons">

            <button
              className="retry-btn"
              onClick={
                retryAnswer
              }
            >
              🔄 Try Answer Again
            </button>

            <button
              className="next-question-btn"
              onClick={
                nextQuestion
              }
              disabled={
                isGeneratingQuestion
              }
            >
              {questionNumber >=
              TOTAL_QUESTIONS
                ? "🏆 Finish Interview"
                : "➜ Next AI Question"}
            </button>

          </div>

        </div>
      )}

      {/* =================================================
          TIPS
      ================================================= */}

      <div className="interview-tips">

        <h2>
          💡 Interview Tips
        </h2>

        <div className="tips-grid">

          <div>
            🎤 Speak clearly
          </div>

          <div>
            🧠 Think before answering
          </div>

          <div>
            💪 Stay confident
          </div>

          <div>
            ⭐ Give real examples
          </div>

        </div>

      </div>

    </div>
  );
}

export default InterviewPractice;
