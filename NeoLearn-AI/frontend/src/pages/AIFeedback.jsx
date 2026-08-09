import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AIFeedback.css";

function AIFeedback() {

  const navigate = useNavigate();

  const report =
    JSON.parse(localStorage.getItem("evaluationReport")) || {};

  const strengths = [];

  const improvements = [];

  if ((report.reading || 0) >= 80)
    strengths.push("Excellent Reading Skills");
  else
    improvements.push("Practice reading passages daily.");

  if ((report.writing || 0) >= 80)
    strengths.push("Very Good Writing Ability");
  else
    improvements.push("Improve grammar and sentence formation.");

  if ((report.speaking || 0) >= 80)
    strengths.push("Confident Speaking");
  else
    improvements.push("Practice speaking aloud every day.");

  if ((report.quiz || 0) >= 80)
    strengths.push("Strong Subject Knowledge");
  else
    improvements.push("Revise lesson concepts before attempting quizzes.");

  return (

    <div className="feedback-page">

      <div className="feedback-card">

        <h1>🤖 NeoLearn AI Feedback</h1>

        <p>

          Personalized Learning Analysis

        </p>

        <div className="section">

          <h2>🌟 Your Strengths</h2>

          <ul>

            {

              strengths.length === 0 ?

              <li>Keep practicing consistently.</li>

              :

              strengths.map((item,index)=>(

                <li key={index}>{item}</li>

              ))

            }

          </ul>

        </div>

        <div className="section">

          <h2>📈 Areas to Improve</h2>

          <ul>

            {

              improvements.map((item,index)=>(

                <li key={index}>{item}</li>

              ))

            }

          </ul>

        </div>

        <div className="section recommendation">

          <h2>🎯 AI Recommendation</h2>

          <p>

            {report.recommendation}

          </p>

        </div>

        <div className="section">

          <h2>📚 Recommended Next Lessons</h2>

          <ul>

            {

              report.overall >= 80 ?

              <>

                <li>Advanced Reading</li>

                <li>Story Comprehension</li>

                <li>Essay Writing</li>

                <li>Group Discussion</li>

                <li>Interview Preparation</li>

              </>

              :

              report.overall >= 60 ?

              <>

                <li>Grammar Basics</li>

                <li>Vocabulary Builder</li>

                <li>Reading Practice</li>

                <li>Speaking Practice</li>

                <li>Paragraph Writing</li>

              </>

              :

              <>

                <li>Alphabet Basics</li>

                <li>Greetings</li>

                <li>Numbers</li>

                <li>Simple Words</li>

                <li>Basic Sentences</li>

              </>

            }

          </ul>

        </div>

        <button

          className="finish-btn"

          onClick={()=>navigate("/dashboard")}

        >

          Finish Learning

        </button>

      </div>

    </div>

  );

}

export default AIFeedback;