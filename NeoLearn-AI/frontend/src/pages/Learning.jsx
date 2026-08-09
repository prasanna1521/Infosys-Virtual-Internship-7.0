import React, { useState } from "react";
import "../styles/Learning.css";

function Learning() {

  const [activeTab, setActiveTab] = useState("learn");

const [search, setSearch] = useState("");
const [xp, setXP] = useState(0);
const [progress, setProgress] = useState(0);

  const lesson = {
    id: 1,
    title: "Alphabet Line & Curve Tracing",
    description:
      "Learn how to trace straight lines, curves and basic alphabet strokes."
  };
  
  return (

    <div className="learning-container">

      <aside className="sidebar">

        <h2>📚 Lessons</h2>

        <div className="lesson-card active">

          <h3>Lesson 1</h3>

          <p>{lesson.title}</p>

        </div>

      </aside>

      <main className="content">

        <div className="lesson-header">

          <h1>{lesson.title}</h1>

          <p>{lesson.description}</p>

        </div>

        <div className="tab-buttons">

          <button
            onClick={() => setActiveTab("learn")}
            className={activeTab === "learn" ? "active-tab" : ""}
          >
            📖 Learn
          </button>

          <button
            onClick={() => setActiveTab("prepare")}
            className={activeTab === "prepare" ? "active-tab" : ""}
          >
            🧠 Prepare
          </button>

          <button
            onClick={() => setActiveTab("read")}
            className={activeTab === "read" ? "active-tab" : ""}
          >
            🗣 Read
          </button>

          <button
            onClick={() => setActiveTab("practice")}
            className={activeTab === "practice" ? "active-tab" : ""}
          >
            ✍ Practice
          </button>

          <button
            onClick={() => setActiveTab("quiz")}
            className={activeTab === "quiz" ? "active-tab" : ""}
          >
            ❓ Quiz
          </button>

        </div>

        <div className="lesson-content">

          {activeTab === "learn" && (
            <div>
              <h2>📖 Learn</h2>
              <p>
                This section explains the lesson with text, images and examples.
              </p>
            </div>
          )}

          {activeTab === "prepare" && (
            <div>
              <h2>🧠 Prepare</h2>
              <ul>
                <li>✔ Sit comfortably.</li>
                <li>✔ Keep a notebook ready.</li>
                <li>✔ Practice slowly.</li>
              </ul>
            </div>
          )}

          {activeTab === "read" && (
            <div>
              <h2>🗣 Read</h2>
              <p>
                A B C D E F G...
              </p>
            </div>
          )}

          {activeTab === "practice" && (
            <div>
              <h2>✍ Practice</h2>

              <textarea
                rows="6"
                placeholder="Write here..."
              ></textarea>

            </div>
          )}

          {activeTab === "quiz" && (
            <div>

              <h2>❓ Quiz</h2>

              <p>Which letter comes after A?</p>

              <button>A</button>
              <button>B</button>
              <button>C</button>

            </div>
          )}

        </div>

      </main>

    </div>

  );

}

export default Learning;