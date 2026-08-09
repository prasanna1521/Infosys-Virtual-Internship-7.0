// src/pages/Lessons.jsx

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Lessons.css";

function Lessons() {

  const navigate = useNavigate();

  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    axios
      .get("http://localhost:8080/api/lessons")
      .then((res) => {

    const sortedLessons = res.data.sort(
        (a, b) => a.id - b.id
    );

    setLessons(sortedLessons);
    setLoading(false);

})
      .catch((err) => {
        console.error("Error loading lessons:", err);
        setLoading(false);
      });

  }, []);

  if (loading) {
    return (
      <div className="lessons-page">
        <h2>Loading lessons...</h2>
      </div>
    );
  }

  return (
    <div className="lessons-page">

      <h1>📚 Lessons</h1>

      <div className="lesson-container">

        {lessons.map((lesson) => (

          <div
            className="lesson-card"
            key={lesson.id}
          >

            <h2>{lesson.title}</h2>

            <p>
              <strong>Level:</strong> {lesson.level}
            </p>

            <p>⭐ XP : {lesson.xp}</p>

            <button
              onClick={() => navigate(`/lesson/${lesson.id}`)}
            >
              Start Lesson
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Lessons;