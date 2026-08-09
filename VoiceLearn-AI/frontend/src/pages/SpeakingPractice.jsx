import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import speakingLessons from "../data/speakingLessons";
import "../styles/SpeakingPractice.css";

function SpeakingPractice() {
  const navigate = useNavigate();

  // =====================================================
  // CURRENT USER
  // =====================================================

  const currentUser = localStorage.getItem("currentUser");

  const users =
    JSON.parse(localStorage.getItem("users")) || {};

  const user =
    users[currentUser] || {
      completedSpeakingLessons: [],
      xp: 0,
      coins: 0,
    };

  // =====================================================
  // SELECTED LANGUAGE
  // =====================================================

  const selectedLanguage =
    localStorage.getItem("preferredLanguage") || "English";

  // =====================================================
  // STATE
  // =====================================================

  const [completedLessons, setCompletedLessons] =
    useState([]);

  const [xp, setXp] = useState(0);

  const [coins, setCoins] = useState(0);

  const [quote, setQuote] = useState("");

  // =====================================================
  // MOTIVATIONAL QUOTES
  // =====================================================

  const quotes = [
    "🌟 Every expert speaker was once a beginner.",
    "🎤 Practice every day. Progress every day.",
    "💙 Your voice deserves to be heard.",
    "🚀 Small improvements lead to big success.",
    "🏆 Confidence comes from speaking regularly.",
    "🔥 Mistakes are proof that you are learning.",
    "⭐ Speak without fear. Learn without limits.",
  ];

  // =====================================================
  // LANGUAGE LESSONS
  // =====================================================

  const languageLessons =
    speakingLessons.filter(
      (lesson) =>
        lesson.language === selectedLanguage
    );

  // =====================================================
  // LOAD USER DATA
  // =====================================================

  useEffect(() => {
    const completed =
      user.completedSpeakingLessons || [];

    setCompletedLessons(completed);

    const completedLanguageLessons =
      languageLessons.filter((lesson) =>
        completed.includes(lesson.id)
      );

    const totalXP =
      completedLanguageLessons.reduce(
        (total, lesson) =>
          total + (lesson.xp || 0),
        0
      );

    setXp(totalXP);

    setCoins(
      completedLanguageLessons.length * 10
    );

    setQuote(
      quotes[
        Math.floor(
          Math.random() * quotes.length
        )
      ]
    );
  }, [selectedLanguage]);

  // =====================================================
  // TOTAL LESSONS
  // =====================================================

  const normalLessons =
    languageLessons.filter(
      (lesson) =>
        lesson.level >= 1 &&
        lesson.level <= 3
    );

  const totalLessons =
    normalLessons.length;

  // =====================================================
  // COMPLETED LESSONS
  // =====================================================

  const completedLanguageLessons =
    completedLessons.filter((lessonId) =>
      normalLessons.some(
        (lesson) =>
          lesson.id === lessonId
      )
    );

  const completedCount =
    completedLanguageLessons.length;

  // =====================================================
  // PROGRESS
  // =====================================================

  const progress =
    totalLessons === 0
      ? 0
      : Math.round(
          (completedCount /
            totalLessons) *
            100
        );

  // =====================================================
  // CURRENT LEVEL
  // =====================================================

  const level1Count =
    languageLessons.filter(
      (lesson) =>
        lesson.level === 1
    ).length;

  const level2Count =
    languageLessons.filter(
      (lesson) =>
        lesson.level === 2
    ).length;

  const level3Count =
    languageLessons.filter(
      (lesson) =>
        lesson.level === 3
    ).length;

  let currentLevel = 1;

  if (
    completedCount >=
    level1Count +
      level2Count +
      level3Count
  ) {
    currentLevel = 4;
  } else if (
    completedCount >=
    level1Count +
      level2Count
  ) {
    currentLevel = 3;
  } else if (
    completedCount >=
    level1Count
  ) {
    currentLevel = 2;
  }

  // =====================================================
  // OPEN LESSON
  // =====================================================

  const openLesson = (lesson) => {
    if (
      lesson.language !==
      selectedLanguage
    ) {
      alert(
        `This lesson is not available in ${selectedLanguage}.`
      );

      return;
    }

    localStorage.setItem(
      "selectedLesson",
      lesson.id
    );

    navigate(
      `/speaking-lesson/${lesson.id}`
    );
  };

  // =====================================================
  // CHANGE LANGUAGE
  // =====================================================

  const changeLanguage = () => {
    localStorage.removeItem(
      "selectedLesson"
    );

    navigate("/language");
  };

  // =====================================================
  // START LEARNING
  // =====================================================

  const startLearning = () => {
    if (
      languageLessons.length === 0
    ) {
      navigate("/language");
      return;
    }

    const firstLesson =
      languageLessons.find(
        (lesson) =>
          lesson.level <= 3
      );

    if (!firstLesson) {
      return;
    }

    localStorage.setItem(
      "selectedLesson",
      firstLesson.id
    );

    navigate(
      `/speaking-lesson/${firstLesson.id}`
    );
  };

  // =====================================================
  // RENDER LESSON CARD
  // ONLY LEVEL 1 - 3
  // =====================================================

  const renderLessonCard = (
    lesson
  ) => {
    const completed =
      completedLessons.includes(
        lesson.id
      );

    return (
      <div
        key={lesson.id}
        className={`lesson-card ${
          completed
            ? "completed"
            : "unlocked"
        }`}
      >
        <div className="lesson-top">
          <h3>
            {lesson.title}
          </h3>

          <span className="xp">
            ⭐ {lesson.xp} XP
          </span>
        </div>

        <p>
          {lesson.description ||
            lesson.sentence}
        </p>

        {completed ? (
          <button
            className="completed-btn"
            onClick={() =>
              openLesson(lesson)
            }
          >
            🔄 Revision
          </button>
        ) : (
          <button
            className="start-lesson-btn"
            onClick={() =>
              openLesson(lesson)
            }
          >
            ▶ Start Lesson
          </button>
        )}
      </div>
    );
  };

  // =====================================================
  // LEVEL LESSONS
  // =====================================================

  const level1Lessons =
    languageLessons.filter(
      (lesson) =>
        lesson.level === 1
    );

  const level2Lessons =
    languageLessons.filter(
      (lesson) =>
        lesson.level === 2
    );

  const level3Lessons =
    languageLessons.filter(
      (lesson) =>
        lesson.level === 3
    );

  // =====================================================
  // NO LANGUAGE
  // =====================================================

  if (!selectedLanguage) {
    return (
      <div className="speaking-page">
        <div className="special-card">
          <h2>
            🌍 Choose Your Language
          </h2>

          <p>
            Please select a language
            before starting speaking
            practice.
          </p>

          <button
            className="start-lesson-btn"
            onClick={() =>
              navigate("/language")
            }
          >
            🌍 Choose Language
          </button>
        </div>
      </div>
    );
  }

  // =====================================================
  // NO LESSONS
  // =====================================================

  if (
    languageLessons.length === 0
  ) {
    return (
      <div className="speaking-page">
        <div className="special-card">
          <h2>
            ⚠️ No Lessons Found
          </h2>

          <p>
            No lessons are available
            for{" "}
            <strong>
              {selectedLanguage}
            </strong>
            .
          </p>

          <button
            className="start-lesson-btn"
            onClick={() =>
              navigate("/language")
            }
          >
            🌍 Change Language
          </button>
        </div>
      </div>
    );
  }

  // =====================================================
  // MAIN PAGE
  // =====================================================

  return (
    <div className="speaking-page">

      {/* =================================================
          WELCOME
      ================================================= */}

      <div className="welcome-card">

        <div className="welcome-left">

          <h1>
            🎤 Welcome to VoiceLearn AI
          </h1>

          <p>
            Improve your pronunciation,
            confidence and communication
            skills with AI.
          </p>

          <div className="quote-box">
            {quote}
          </div>

          <div className="selected-language">
            🌐 Language:{" "}
            <strong>
              {selectedLanguage}
            </strong>
          </div>

          <button
            className="change-language-btn"
            onClick={
              changeLanguage
            }
          >
            🌍 Change Language
          </button>

        </div>

        <div className="welcome-right">

          <button
            className="start-btn"
            onClick={
              startLearning
            }
          >
            🚀 Start Learning
          </button>

          {/* PROGRESS */}

          <div className="progress-card">

            <h3>
              Today's Progress
            </h3>

            <div className="progress-bar">

              <div
                className="progress-fill"
                style={{
                  width:
                    `${progress}%`,
                }}
              />

            </div>

            <h2>
              {progress}%
            </h2>

          </div>

          {/* STATS */}

          <div className="stats-grid">

            <div className="stat-box">
              <h3>
                ⭐ XP
              </h3>

              <h2>
                {xp}
              </h2>
            </div>

            <div className="stat-box">
              <h3>
                🪙 Coins
              </h3>

              <h2>
                {coins}
              </h2>
            </div>

            <div className="stat-box">
              <h3>
                ✅ Completed
              </h3>

              <h2>
                {completedCount}/
                {totalLessons}
              </h2>
            </div>

            <div className="stat-box">
              <h3>
                🏅 Level
              </h3>

              <h2>
                {currentLevel}
              </h2>
            </div>

          </div>

        </div>

      </div>

      {/* =================================================
          LEVEL 1
      ================================================= */}

      {level1Lessons.length > 0 && (
        <section className="level-section">

          <h2 className="level-title">
            🟢 Level 1 - Basic Words
          </h2>

          <div className="lesson-grid">
            {level1Lessons.map(
              renderLessonCard
            )}
          </div>

        </section>
      )}

      {/* =================================================
          LEVEL 2
      ================================================= */}

      {level2Lessons.length > 0 && (
        <section className="level-section">

          <h2 className="level-title">
            🟡 Level 2 - Simple Sentences
          </h2>

          <div className="lesson-grid">
            {level2Lessons.map(
              renderLessonCard
            )}
          </div>

        </section>
      )}

      {/* =================================================
          LEVEL 3
      ================================================= */}

      {level3Lessons.length > 0 && (
        <section className="level-section">

          <h2 className="level-title">
            🔵 Level 3 - Speaking Practice
          </h2>

          <div className="lesson-grid">
            {level3Lessons.map(
              renderLessonCard
            )}
          </div>

        </section>
      )}

      {/* =================================================
          LEVEL 4 - INTERVIEW
      ================================================= */}

      <section className="special-section">

        <div className="special-card interview-card">

          <div className="special-icon">
            🤖
          </div>

          <h2>
            AI Mock Interview
          </h2>

          <p>
            Practice real HR and
            technical interview
            questions with our AI
            interviewer.
          </p>

          <div className="special-features">
            <span>🎤 Speaking</span>
            <span>🤖 AI Questions</span>
            <span>📊 AI Evaluation</span>
          </div>

          <button
            className="start-lesson-btn"
            onClick={() =>
              navigate(
                "/interview-practice"
              )
            }
          >
            🎤 Start AI Interview
          </button>

        </div>

      </section>

      {/* =================================================
          FINAL TEST
      ================================================= */}

      <section className="special-section">

        <div className="special-card test-card">

          <div className="special-icon">
            📝
          </div>

          <h2>
            Final Speaking Test
          </h2>

          <p>
            Test your speaking,
            pronunciation, fluency
            and communication skills.
          </p>

          <div className="special-features">
            <span>🎤 Speaking</span>
            <span>📝 Questions</span>
            <span>📊 Score</span>
          </div>

          <button
            className="start-lesson-btn"
            onClick={() =>
              navigate(
                "/certification"
              )
            }
          >
            📝 Start Final Test
          </button>

        </div>

      </section>

      {/* =================================================
          CERTIFICATE
      ================================================= */}

      <section className="special-section">

        <div className="special-card certificate-card">

          <div className="special-icon">
            🏆
          </div>

          <h2>
            VoiceLearn AI Certificate
          </h2>

          <p>
            Complete your speaking
            journey and earn your
            VoiceLearn AI certificate.
          </p>

          <div className="special-features">
            <span>🏆 Achievement</span>
            <span>🎓 Certificate</span>
            <span>⭐ Completion</span>
          </div>

          <button
            className="certificate-btn"
            onClick={() =>
              navigate(
                "/certification"
              )
            }
          >
            🏆 View Certificate
          </button>

        </div>

      </section>

      {/* =================================================
          AI COACH
      ================================================= */}

      <section className="motivation-card">

        <h2>
          🤖 VoiceLearn AI Coach
        </h2>

        <p>
          {completedCount ===
          totalLessons
            ? "🎉 Amazing! You completed every speaking lesson."
            : completedCount >= 10
            ? "🔥 Fantastic! Your confidence is improving."
            : "💙 Every recording makes you better. Keep speaking."}
        </p>

      </section>

    </div>
  );
}

export default SpeakingPractice;