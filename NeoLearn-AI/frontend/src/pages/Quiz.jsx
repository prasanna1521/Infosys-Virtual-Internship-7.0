import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Quiz.css";

function Quiz() {
  const navigate = useNavigate();

  const questions = [
    {
      question: "What do we say when meeting someone?",
      options: [
        "Hello",
        "Goodbye",
        "Thank You",
        "Sorry"
      ],
      answer: "Hello"
    },

    {
      question: "Choose the correct sentence.",
      options: [
        "I is a student",
        "I am a student",
        "I are a student",
        "Me student"
      ],
      answer: "I am a student"
    },

    {
      question: "Which word is a greeting?",
      options: [
        "Hello",
        "Book",
        "Chair",
        "School"
      ],
      answer: "Hello"
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [selectedAnswer, setSelectedAnswer] = useState("");

  const [score, setScore] = useState(0);

  const handleNext = () => {

    if (
      selectedAnswer ===
      questions[currentQuestion].answer
    ) {

      setScore(score + 1);

    }

    setSelectedAnswer("");

    if (
      currentQuestion <
      questions.length - 1
    ) {

      setCurrentQuestion(
        currentQuestion + 1
      );

    } else {

      finishQuiz();

    }

  };

  const finishQuiz = () => {

    const xp =
      Number(localStorage.getItem("xp")) || 0;

    const coins =
      Number(localStorage.getItem("coins")) || 0;

    localStorage.setItem(
      "xp",
      xp + score * 10
    );

    localStorage.setItem(
      "coins",
      coins + score * 5
    );

    alert(
      `Quiz Completed!\n\nScore : ${score}/${questions.length}`
    );

    navigate("/dashboard");

  };

  return (

    <div className="quiz-page">

      <div className="quiz-card">

        <h2>

          Question

          {currentQuestion + 1}

          /

          {questions.length}

        </h2>

        <h3>

          {

            questions[currentQuestion]
              .question

          }

        </h3>

        <div className="options">

          {

            questions[currentQuestion]
              .options.map(

              (option, index) => (

                <button

                  key={index}

                  className={
                    selectedAnswer === option
                      ? "option selected"
                      : "option"
                  }

                  onClick={() =>
                    setSelectedAnswer(option)
                  }

                >

                  {option}

                </button>

              )

            )

          }

        </div>

        <button

          className="next-btn"

          onClick={handleNext}

        >

          {

            currentQuestion ===
            questions.length - 1

              ? "Submit Quiz"

              : "Next"

          }

        </button>

      </div>

    </div>

  );

}

export default Quiz;