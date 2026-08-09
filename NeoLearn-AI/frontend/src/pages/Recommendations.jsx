import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Recommendations.css";

function Recommendations() {

  const navigate = useNavigate();

  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {

    const progress =
      Number(localStorage.getItem("completedLessons")) || 0;

    let lessons = [];

    if (progress < 5) {

      lessons = [
        "English Alphabet",
        "Basic Greetings",
        "Numbers",
        "Colors",
        "Simple Words"
      ];

    } else if (progress < 15) {

      lessons = [
        "Sentence Formation",
        "Grammar Basics",
        "Vocabulary",
        "Reading Practice",
        "Writing Practice"
      ];

    } else {

      lessons = [
        "Story Reading",
        "Conversation",
        "Paragraph Writing",
        "Speaking Practice",
        "Advanced Grammar"
      ];

    }

    setRecommendations(lessons);

  }, []);

  return (

    <div className="recommendation-page">

      <h1>🤖 AI Recommendations</h1>

      <p>
        Based on your learning progress, NeoLearn AI recommends these lessons.
      </p>

      <div className="recommendation-list">

        {

          recommendations.map((lesson,index)=>(

            <div
              className="recommend-card"
              key={index}
            >

              <h3>{lesson}</h3>

              <button
                onClick={()=>navigate("/lessons")}
              >
                Start Learning
              </button>

            </div>

          ))

        }

      </div>

    </div>

  );

}

export default Recommendations;