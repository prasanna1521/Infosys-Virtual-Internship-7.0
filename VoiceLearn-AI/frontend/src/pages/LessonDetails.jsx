import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

import AudioRecorder from "./AudioRecorder";
import WritingSpace from "./WritingSpace";

import "../styles/LessonDetails.css";

function LessonDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [lesson, setLesson] = useState(null);

  const [practiceAnswer, setPracticeAnswer] = useState("");
  const [answers, setAnswers] = useState({});

  const [score, setScore] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const [audioBlob, setAudioBlob] = useState(null);
  const [writingTaskText, setWritingTaskText] = useState("");

  const [practiceSubmitted, setPracticeSubmitted] = useState(false);
  const [writingSubmitted, setWritingSubmitted] = useState(false);
  const [speakingSubmitted, setSpeakingSubmitted] = useState(false);
  const [jamSubmitted, setJamSubmitted] = useState(false);

  const [earnedXP, setEarnedXP] = useState(false);

  useEffect(() => {

    axios
      .get(`http://localhost:8080/api/lessons/${id}`)
      .then((res) => {

        const lessonData =
          typeof res.data.lessonData === "string"
            ? JSON.parse(res.data.lessonData)
            : res.data.lessonData;

        setLesson({
          ...res.data,
          ...lessonData,
        });

      })
      .catch((err) => console.log(err));

  }, [id]);

  if (!lesson) {

    return (
      <div className="loading-page">
        <h2>Loading Lesson...</h2>
      </div>
    );

  }

  const getEmbedUrl = (url) => {

    if (!url) return "";

    let videoId = "";

    if (url.includes("youtube.com/watch")) {

      const params = new URLSearchParams(
        new URL(url).search
      );

      videoId = params.get("v");

    } else if (url.includes("youtu.be/")) {

      videoId = url.split("youtu.be/")[1]?.split("?")[0];

    } else if (url.includes("youtube.com/embed/")) {

      videoId = url
        .split("youtube.com/embed/")[1]
        ?.split("?")[0];

    }

    return videoId
      ? `https://www.youtube.com/embed/${videoId}`
      : url;

  };

  const handlePracticeSubmit = () => {

    if (!practiceAnswer.trim()) {

      alert("Please write your answer first.");

      return;

    }

    setPracticeSubmitted(true);

    alert("Practice Submitted Successfully!");

  };

  const handleOptionChange = (index, option) => {

    setAnswers((prev) => ({
      ...prev,
      [index]: option,
    }));

  };

  const submitQuiz = () => {

    let total = 0;

    lesson.quiz.forEach((q, index) => {

      if (answers[index] === q.answer) {

        total++;

      }

    });

    setScore(total);
    setSubmitted(true);

    // Logged-in user
    const currentUser = localStorage.getItem("currentUser");

    const users =
      JSON.parse(localStorage.getItem("users")) || {};

    const user = users[currentUser];

    if (!user) {

      alert("User not found.");

      return;

    }

    user.quizScore = total;
    user.totalQuiz = lesson.quiz.length;

    user.readingScore = Math.round(
      (total / lesson.quiz.length) * 100
    );

    user.writingScore =
      writingSubmitted ? 100 : 0;

    user.speakingScore =
      speakingSubmitted ? 100 : 0;

    const fullQuiz =
      total === lesson.quiz.length;

    const lessonCompleted =
      fullQuiz &&
      practiceSubmitted &&
      writingSubmitted &&
      speakingSubmitted &&
      jamSubmitted;

    if (!user.completedLessonIds) {

      user.completedLessonIds = [];

    }
        if (lessonCompleted) {

      if (!user.completedLessonIds.includes(lesson.id)) {

        // Award XP
        user.xp = (user.xp || 0) + lesson.xp;

        // Award Coins
        user.coins = (user.coins || 0) + 10;

        // Increase completed lessons
        user.completedLessons =
          (user.completedLessons || 0) + 1;

        // Save completed lesson id
        // Save completed lesson id
user.completedLessonIds.push(lesson.id);

// DO NOT increase streak here.
// Streak is managed in Dashboard based on login dates.

// Save user
users[currentUser] = user;

localStorage.setItem(
  "users",
  JSON.stringify(users)
);

        setEarnedXP(true);

        alert(
          `🎉 Congratulations!

Lesson Completed Successfully!

⭐ XP Earned : ${lesson.xp}

🪙 Coins Earned : 10`
        );

      } else {

        setEarnedXP(false);

        alert(
          "✅ You have already completed this lesson.\n\nNo additional XP or Coins awarded."
        );

      }

    } else {

      setEarnedXP(false);

      let pending = "";

      if (!practiceSubmitted)
        pending += "• Submit Practice Task\n";

      if (!speakingSubmitted)
        pending += "• Complete Speaking Task\n";

      if (!jamSubmitted)
        pending += "• Submit JAM Task\n";

      if (!writingSubmitted)
        pending += "• Submit Writing Task\n";

      if (!fullQuiz)
        pending += "• Score Full Marks in Quiz\n";

      alert(
        "Complete the following before finishing the lesson:\n\n" +
          pending
      );

      users[currentUser] = user;

      localStorage.setItem(
        "users",
        JSON.stringify(users)
      );

    }

  };
  return (

<div className="details-page">

  <div className="details-card">

    <button
      className="back-btn"
      onClick={() => navigate("/lessons")}
    >
      ← Back to Lessons
    </button>

    <h1>{lesson.title}</h1>

    <div className="lesson-info">
      <span>📚 {lesson.level}</span>
      <span>⭐ {lesson.xp} XP</span>
    </div>

    <hr />

    <h2>📖 Learn</h2>

    <p>{lesson.learn}</p>

    <hr />

    <h2>📚 Reading Passage</h2>

    <p>{lesson.reading}</p>

    <hr />

    <h2>🎯 Learning Objectives</h2>

    <ul>
      {lesson.objectives?.map((obj, index) => (
        <li key={index}>{obj}</li>
      ))}
    </ul>

    <hr />

    <h2>📝 Practice Activities</h2>

    <ul>
      {lesson.practice?.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>

    <textarea
      rows="6"
      className="practice-textarea"
      value={practiceAnswer}
      onChange={(e) => setPracticeAnswer(e.target.value)}
      placeholder="Write your answer here..."
    />

    <button
      className="submit-btn"
      onClick={handlePracticeSubmit}
    >
      {practiceSubmitted ? "✓ Practice Submitted" : "Submit Practice"}
    </button>

    <hr />

    <h2>🎤 Speaking Assessment</h2>

    <AudioRecorder
      audioPrompt={lesson.speaking}
      onRecordingComplete={(blob) => {
        setAudioBlob(blob);
        setSpeakingSubmitted(true);
      }}
    />

    <hr />

    <h2>💼 Recently Asked Questions</h2>

<ul>
  {(lesson.Recently_Asked_Questions || lesson.interview)?.map(
    (item, index) => (
      <li key={index}>{item}</li>
    )
  )}
</ul>

    <hr />

    <h2>🎙️ JAM Topic</h2>

    <div className="jam-box">

      <p>{lesson.jam}</p>

      <AudioRecorder
        audioPrompt={lesson.jam}
        onRecordingComplete={() => {
          setJamSubmitted(true);
        }}
      />

      <button
        className="submit-btn"
        onClick={() => {

          if (!jamSubmitted) {
            alert("Please record your JAM first.");
            return;
          }

          alert("JAM Submitted Successfully!");

        }}
      >
        {jamSubmitted ? "✓ JAM Submitted" : "Submit JAM"}
      </button>

    </div>

    <hr />

    <h2>✍️ Writing Task</h2>

    <WritingSpace
      writingInputPrompt={lesson.writing}
      onWritingSubmit={(text) => {
        setWritingTaskText(text);
        setWritingSubmitted(true);
      }}
    />

    {lesson.coding && (

      <>

        <hr />

        <h2>💻 Coding Practice</h2>

        <div className="coding-box">
          <p>{lesson.coding}</p>
        </div>

      </>

    )}

    <hr />

    <h2>🎥 Video Lesson</h2>

    <div className="video-container">
      <iframe
        width="100%"
        height="450"
        src={getEmbedUrl(lesson.video)}
        title={lesson.title}
        allowFullScreen
      />

    </div>

    <hr />

    <h2>📝 Quiz Assessment</h2>

    {lesson.quiz?.map((q, index) => (

      <div
        className="quiz-card"
        key={index}
      >

        <h3>
          {index + 1}. {q.question}
        </h3>

        {q.options.map((option, i) => (

          <label
            className="quiz-option"
            key={i}
          >

            <input
              type="radio"
              checked={answers[index] === option}
              onChange={() =>
                handleOptionChange(index, option)
              }
            />

            {option}

          </label>

        ))}

      </div>

    ))}

    <button
      className="submit-quiz-btn"
      onClick={submitQuiz}
    >
      Submit Quiz
    </button>
          {submitted && (

        <div className="quiz-result">

          <h2>

            {earnedXP
              ? "🎉 Lesson Completed Successfully!"
              : "📋 Quiz Submitted"}

          </h2>

          <h3>

            Quiz Score : {score}/{lesson.quiz.length}

          </h3>

          {earnedXP ? (

            <>

              <h3>

                ⭐ XP Earned : {lesson.xp}

              </h3>

              <p
                style={{
                  color: "green",
                  fontWeight: "bold",
                  marginTop: "10px",
                  fontSize: "17px"
                }}
              >

                ✅ Congratulations!

                <br /><br />

                You have successfully completed this lesson.

                <br />

                Practice ✓

                <br />

                Speaking ✓

                <br />

                JAM ✓

                <br />

                Writing ✓

                <br />

                Quiz ✓ (Full Marks)

              </p>

            </>

          ) : (

            <p
              style={{
                color: "red",
                fontWeight: "bold",
                marginTop: "10px",
                fontSize: "16px"
              }}
            >

              ❌ Lesson is not completed yet.

              <br /><br />

              Complete ALL the following:

              <br />

              • Practice Task

              <br />

              • Speaking Task

              <br />

              • JAM Task

              <br />

              • Writing Task

              <br />

              • Score Full Marks ({lesson.quiz.length}/{lesson.quiz.length}) in Quiz

            </p>

          )}

          <div className="result-buttons">

            <button
              className="back-btn"
              onClick={() => navigate("/lessons")}
            >
              Back to Lessons
            </button>

            <button
              className="dashboard-btn"
              onClick={() => navigate("/dashboard")}
            >
              Dashboard
            </button>

          </div>

        </div>

      )}

    </div>

  </div>

);

}

export default LessonDetails;