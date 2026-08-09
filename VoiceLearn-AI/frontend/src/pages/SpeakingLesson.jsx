import React, {
  useState,
  useRef,
  useEffect
} from "react";

import {
  useParams,
  useNavigate
} from "react-router-dom";

import speakingLessons from "../data/speakingLessons";

import PronunciationCard from "../components/voice/PronunciationCard";

import "../styles/SpeakingLesson.css";


function SpeakingLesson() {

  const { id } = useParams();

  const navigate = useNavigate();


  // =====================================================
  // CURRENT LESSON
  // =====================================================

  const lesson = speakingLessons.find(
    (item) => item.id === Number(id)
  );


  // =====================================================
  // LANGUAGE
  // =====================================================

  const selectedLanguage =
    localStorage.getItem("preferredLanguage") ||
    "English";


  // =====================================================
  // STATES
  // =====================================================

  const [selectedWord, setSelectedWord] = useState(null);

  const [isRecording, setIsRecording] = useState(false);

  const [recordedTranscript, setRecordedTranscript] = useState("");

  const [recordingStatus, setRecordingStatus] = useState("");


  const [analysis, setAnalysis] = useState({

    transcript: "",

    pronunciationScore: 0,

    fluency: 0,

    confidence: 0,

    suggestions: []

  });


  const [quizAnswers, setQuizAnswers] = useState({});

  const [quizScore, setQuizScore] = useState(0);

  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const [audioSubmitted, setAudioSubmitted] = useState(false);

  const [lessonCompleted, setLessonCompleted] = useState(false);

  const [isAlreadyCompleted, setIsAlreadyCompleted] = useState(false);

  const recognitionRef = useRef(null);


  // =====================================================
  // CHECK COMPLETED LESSON
  // =====================================================

  useEffect(() => {

    if (!lesson) {
      return;
    }

    const currentUser =
      localStorage.getItem("currentUser") ||
      localStorage.getItem("userEmail") ||
      localStorage.getItem("email");

    const users =
      JSON.parse(
        localStorage.getItem("users")
      ) || {};

    if (
      currentUser &&
      users[currentUser]?.completedSpeakingLessons
    ) {

      if (
        users[currentUser]
          .completedSpeakingLessons
          .includes(lesson.id)
      ) {

        setIsAlreadyCompleted(true);

      }

    }

  }, [lesson]);


  // =====================================================
  // LESSON NOT FOUND
  // =====================================================

  if (!lesson) {

    return (

      <div className="lesson-container">

        <div className="lesson-card">

          <h1>
            ⚠️ Lesson Not Found
          </h1>

          <button
            className="back-btn"
            onClick={() =>
              navigate("/speaking")
            }
          >
            ← Back to Speaking
          </button>

        </div>

      </div>

    );

  }


  // =====================================================
  // GET SAME-LANGUAGE LESSONS
  // =====================================================

  const languageLessons =
    speakingLessons.filter(
      (item) =>
        item.language === selectedLanguage
    );


  // =====================================================
  // VOICE RECOGNITION
  // =====================================================

  const startRecording = () => {

    setRecordedTranscript("");

    setRecordingStatus(
      "🎤 Listening... Speak into your microphone now."
    );


    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;


    if (!SpeechRecognition) {

      alert(
        "Speech recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge."
      );

      setRecordingStatus(
        "Browser unsupported for voice recognition."
      );

      return;

    }


    try {

      const recognition =
        new SpeechRecognition();


      recognition.continuous = true;

      recognition.interimResults = true;


      // -------------------------------------------------
      // Language for speech recognition
      // -------------------------------------------------

      if (selectedLanguage === "Telugu") {

        recognition.lang = "te-IN";

      } else if (
        selectedLanguage === "Hindi"
      ) {

        recognition.lang = "hi-IN";

      } else {

        recognition.lang = "en-US";

      }


      recognition.onresult =
        (event) => {

          let transcriptText = "";


          for (
            let i = event.resultIndex;
            i < event.results.length;
            i++
          ) {

            transcriptText +=
              event.results[i][0]
                .transcript;

          }


          setRecordedTranscript(
            transcriptText.trim()
          );

        };


      recognition.onerror =
        (event) => {

          console.error(
            "Speech Recognition Error:",
            event.error
          );


          if (
            event.error ===
            "not-allowed"
          ) {

            setRecordingStatus(
              "Microphone access denied. Please allow microphone permissions."
            );

          } else if (
            event.error ===
            "no-speech"
          ) {

            setRecordingStatus(
              "No speech detected. Please try again."
            );

          } else {

            setRecordingStatus(
              `Error: ${event.error}`
            );

          }


          setIsRecording(false);

        };


      recognition.onend = () => {

        setIsRecording(false);

      };


      recognitionRef.current =
        recognition;


      recognition.start();

      setIsRecording(true);

    } catch (error) {

      console.error(error);

      setRecordingStatus(
        "Could not start recording."
      );

      setIsRecording(false);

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
          "Recognition already stopped."
        );

      }

    }


    setIsRecording(false);

    setRecordingStatus(
      "✅ Recording stopped."
    );

  };


  // =====================================================
  // NORMALIZE TEXT
  // =====================================================

  const normalizeText = (text) => {

    return text
      .toLowerCase()
      .replace(
        /[^\p{L}\p{N}\s]/gu,
        ""
      )
      .split(/\s+/)
      .filter(Boolean);

  };


  // =====================================================
  // PRONUNCIATION ANALYSIS
  // =====================================================

  const handleVoiceAnalysisSubmit = () => {

    if (
      !recordedTranscript ||
      recordedTranscript.trim() === ""
    ) {

      alert(
        "No speech detected! Click Start Recording and read the sentence."
      );

      return;

    }


    const originalWords =
      normalizeText(
        lesson.sentence
      );


    const spokenWords =
      normalizeText(
        recordedTranscript
      );


    if (
      originalWords.length === 0 ||
      spokenWords.length === 0
    ) {

      alert(
        "Unable to analyze the recording."
      );

      return;

    }


    // -------------------------------------------------
    // Compare words
    // -------------------------------------------------

    let matchCount = 0;


    spokenWords.forEach(
      (word) => {

        if (
          originalWords.includes(word)
        ) {

          matchCount++;

        }

      }
    );


    // -------------------------------------------------
    // Pronunciation score
    // -------------------------------------------------

    const calculatedScore =
      Math.min(
        100,
        Math.round(
          (
            matchCount /
            originalWords.length
          ) * 100
        )
      );


    // -------------------------------------------------
    // Fluency
    // -------------------------------------------------

    const calculatedFluency =
      Math.min(
        100,
        Math.max(
          10,
          calculatedScore - 5
        )
      );


    // -------------------------------------------------
    // Confidence
    // -------------------------------------------------

    const calculatedConfidence =
      Math.min(
        100,
        Math.max(
          10,
          calculatedScore + 5
        )
      );


    // -------------------------------------------------
    // Suggestions
    // -------------------------------------------------

    let suggestions = [];


    if (
      calculatedScore >= 90
    ) {

      suggestions = [

        "Excellent pronunciation!",

        "Your words are very clear.",

        "Keep maintaining this speaking pace."

      ];

    } else if (
      calculatedScore >= 70
    ) {

      suggestions = [

        "Good pronunciation.",

        "Try speaking a little more clearly.",

        "Focus on difficult words."

      ];

    } else {

      suggestions = [

        "Try reading slower for higher accuracy.",

        "Focus on clear word endings.",

        "Practice the sentence several times."

      ];

    }


    // -------------------------------------------------
    // Save analysis
    // -------------------------------------------------

    setAnalysis({

      transcript:
        recordedTranscript,

      pronunciationScore:
        calculatedScore,

      fluency:
        calculatedFluency,

      confidence:
        calculatedConfidence,

      suggestions

    });


    setAudioSubmitted(true);

  };


  // =====================================================
  // QUIZ
  // =====================================================

  const submitQuiz = () => {

    let total = 0;


    lesson.quiz.forEach(
      (question, index) => {

        if (
          quizAnswers[index] ===
          question.answer
        ) {

          total++;

        }

      }
    );


    setQuizScore(total);

    setQuizSubmitted(true);

  };


  // =====================================================
  // COMPLETE LESSON (UPDATED FIXED LOGIC)
  // =====================================================

  const completeLesson = () => {

    if (!audioSubmitted) {

      alert(
        "Please complete and submit the speaking activity first."
      );

      return;

    }


    if (!quizSubmitted) {

      alert(
        "Please submit the quiz first."
      );

      return;

    }


    if (
      quizScore !==
      lesson.quiz.length
    ) {

      alert(
        "Score full marks on the quiz to complete the lesson."
      );

      return;

    }


    let currentUser =
      localStorage.getItem("currentUser") ||
      localStorage.getItem("userEmail") ||
      localStorage.getItem("email");


    let users =
      JSON.parse(
        localStorage.getItem("users")
      ) || {};


    // Fallback: If no currentUser key exists, create a default session key
    if (!currentUser) {
      currentUser = "guest_user";
      localStorage.setItem("currentUser", currentUser);
    }


    // Fallback: Initialize user entry if missing in 'users' object
    if (!users[currentUser]) {
      users[currentUser] = {
        completedSpeakingLessons: [],
        xp: 0,
        coins: 0
      };
    }


    if (
      !users[currentUser]
        .completedSpeakingLessons
    ) {

      users[currentUser]
        .completedSpeakingLessons = [];

    }


    if (
      !users[currentUser]
        .completedSpeakingLessons
        .includes(lesson.id)
    ) {

      users[currentUser]
        .completedSpeakingLessons
        .push(lesson.id);


      users[currentUser].xp =
        (
          users[currentUser].xp ||
          0
        ) + (lesson.xp || 20);


      users[currentUser].coins =
        (
          users[currentUser].coins ||
          0
        ) + 10;


      localStorage.setItem(
        "users",
        JSON.stringify(users)
      );

    }


    setLessonCompleted(true);

  };


  // =====================================================
  // NEXT LESSON
  // =====================================================

  const nextLesson = () => {

    // Get the current lesson position
    const currentIndex =
      languageLessons.findIndex(
        (item) =>
          Number(item.id) ===
          Number(lesson.id)
      );


    // Find next lesson from SAME LANGUAGE
    const next =
      languageLessons[
        currentIndex + 1
      ];


    if (next) {

      localStorage.setItem(
        "selectedLesson",
        next.id
      );


      // Reset selected lesson states
      setSelectedWord(null);

      setRecordedTranscript("");

      setRecordingStatus("");

      setAudioSubmitted(false);

      setQuizAnswers({});

      setQuizScore(0);

      setQuizSubmitted(false);

      setLessonCompleted(false);


      // Navigate to next lesson
      navigate(
        `/speaking-lesson/${next.id}`
      );

    } else {

      // No more lessons
      alert(
        "🎉 You completed all lessons in this language!"
      );


      navigate(
        "/speaking"
      );

    }

  };


  // =====================================================
  // RENDER
  // =====================================================

  return (

    <div className="lesson-container">

      {/* BACK */}

      <button
        className="back-btn"
        onClick={() =>
          navigate("/speaking")
        }
      >
        ← Back to Speaking
      </button>


      {/* HEADER */}

      <div className="lesson-header">

        <h1>

          {lesson.title}

          {isAlreadyCompleted && (

            <span
              style={{
                fontSize: "16px",
                color: "#16a34a",
                marginLeft: "10px"
              }}
            >
              🔄 Revision Mode
            </span>

          )}

        </h1>


        <div className="lesson-meta">

          <span>
            ⭐ {lesson.xp} XP
          </span>

          <span>
            📘 {lesson.category}
          </span>

        </div>

      </div>


      {/* MAIN LAYOUT */}

      <div className="lesson-layout">


        {/* =================================================
            VIDEO
        ================================================= */}

        <div className="lesson-card">

          <h2>
            🎥 Watch & Learn
          </h2>


          <iframe
            className="lesson-video"
            src={
              `https://www.youtube.com/embed/${
                lesson.video?.includes("v=")
                  ? lesson.video
                      .split("v=")[1]
                  : lesson.video
              }`
            }
            title={lesson.title}
            allowFullScreen
          />

        </div>


        {/* =================================================
            VOCABULARY
        ================================================= */}

        <div className="lesson-card vocabulary-card">

          <h2>
            📚 Vocabulary
          </h2>


          <div className="word-list">

            {lesson.words.map(
              (word, index) => {

                const isSelected =
                  selectedWord === word;


                return (

                  <button
                    key={index}
                    type="button"
                    className={
                      `word-pill ${
                        isSelected
                          ? "active"
                          : ""
                      }`
                    }
                    onClick={() => {

                      setSelectedWord(
                        word
                      );


                      if (
                        "speechSynthesis"
                        in window
                      ) {

                        const utterance =
                          new SpeechSynthesisUtterance(
                            word
                          );


                        if (
                          selectedLanguage ===
                          "Telugu"
                        ) {

                          utterance.lang =
                            "te-IN";

                        } else if (
                          selectedLanguage ===
                          "Hindi"
                        ) {

                          utterance.lang =
                            "hi-IN";

                        } else {

                          utterance.lang =
                            "en-US";

                        }


                        window
                          .speechSynthesis
                          .speak(
                            utterance
                          );

                      }

                    }}
                  >

                    <span
                      className="diamond-bullet"
                    >
                      ◆
                    </span>

                    <span
                      className="word-text"
                    >
                      {word}
                    </span>

                  </button>

                );

              }
            )}

          </div>

        </div>


        {/* =================================================
            READING
        ================================================= */}

        <div className="lesson-card">

          <h2>
            📖 Read Aloud
          </h2>


          <div className="reading-box">

            {lesson.sentence}

          </div>

        </div>


        {/* =================================================
            SPEAKING
        ================================================= */}

        <div className="lesson-card">

          <h2>
            🎤 Speaking Practice
          </h2>


          <p className="instruction">

            Click{" "}
            <strong>
              Start Recording
            </strong>
            , read the sentence aloud,
            then click{" "}
            <strong>
              Submit Audio
            </strong>
            .

          </p>


          <div className="voice-container">

            <h3>
              🎤 Voice Recorder
            </h3>


            <div className="recorder-controls">

              {!isRecording ? (

                <button
                  className="record-btn"
                  onClick={
                    startRecording
                  }
                >
                  🔴 Start Recording
                </button>

              ) : (

                <button
                  className="stop-btn"
                  onClick={
                    stopRecording
                  }
                >
                  ⏹️ Stop Recording
                </button>

              )}

            </div>


            {recordingStatus && (

              <div
                style={{
                  margin: "10px 0",
                  color: "#2563eb",
                  fontWeight: "500"
                }}
              >
                {recordingStatus}
              </div>

            )}


            {recordedTranscript ? (

              <div
                className="transcript-preview"
              >

                <strong>
                  Captured Speech:
                </strong>{" "}

                "{recordedTranscript}"

              </div>

            ) : (

              <div
                style={{
                  margin: "10px 0",
                  fontStyle: "italic",
                  color: "#64748b"
                }}
              >
                No speech captured yet.
              </div>

            )}


            <div
              style={{
                marginTop: "15px"
              }}
            >

              <button
                className="submit-btn"
                onClick={
                  handleVoiceAnalysisSubmit
                }
                disabled={
                  !recordedTranscript
                }
              >
                📤 Submit Audio
              </button>

            </div>

          </div>

        </div>


        {/* =================================================
            AI FEEDBACK
        ================================================= */}

        {audioSubmitted && (

          <div className="lesson-card">

            <PronunciationCard
              transcript={
                analysis.transcript
              }

              pronunciationScore={
                analysis.pronunciationScore
              }

              fluency={
                analysis.fluency
              }

              confidence={
                analysis.confidence
              }

              suggestions={
                analysis.suggestions
              }

            />

          </div>

        )}


        {/* =================================================
            QUIZ
        ================================================= */}

        <div className="lesson-card">

          <h2>
            📝 Lesson Quiz
          </h2>


          <p className="quiz-info">

            Answer all questions correctly
            to finish the practice.

          </p>


          {lesson.quiz.map(
            (question, index) => (

              <div
                key={index}
                className="quiz-card"
              >

                <h3>

                  {index + 1}.{" "}
                  {question.question}

                </h3>


                <div className="options">

                  {question.options.map(
                    (option, i) => (

                      <label
                        key={i}
                        className="option"
                      >

                        <input
                          type="radio"
                          name={`question-${index}`}
                          value={option}
                          checked={
                            quizAnswers[index] ===
                            option
                          }
                          onChange={() =>
                            setQuizAnswers({
                              ...quizAnswers,
                              [index]:
                                option
                            })
                          }
                        />

                        <span>
                          {option}
                        </span>

                      </label>

                    )
                  )}

                </div>

              </div>

            )
          )}


          <button
            className="submit-quiz-btn"
            onClick={submitQuiz}
          >
            📤 Submit Quiz
          </button>


          {quizSubmitted && (

            <div className="quiz-result">

              <h2>

                🎯 Score :{" "}
                {quizScore}/
                {lesson.quiz.length}

              </h2>


              {quizScore ===
              lesson.quiz.length ? (

                <div className="success-box">

                  <h3>
                    🎉 Excellent!
                  </h3>

                  <p>
                    You answered every
                    question correctly.
                  </p>

                </div>

              ) : (

                <div className="error-box">

                  <h3>
                    😔 Try Again
                  </h3>

                  <p>
                    You need full marks before
                    completing this practice.
                  </p>

                </div>

              )}

            </div>

          )}

        </div>


        {/* =================================================
            AI COACH
        ================================================= */}

        <div className="lesson-card ai-card">

          <h2>
            🤖 VoiceLearn AI Coach
          </h2>


          {audioSubmitted ? (

            <div>

              <h3>
                🎉 Great Job!
              </h3>

              <p>

                Every time you practice your
                speaking, your pronunciation,
                confidence and fluency become
                better.

              </p>


              <div className="coach-tips">

                <div className="tip">
                  💙 Practice for at least
                  15 minutes every day.
                </div>

                <div className="tip">
                  🎤 Read every sentence
                  slowly and naturally.
                </div>

                <div className="tip">
                  📖 Learn new vocabulary
                  before speaking.
                </div>

                <div className="tip">
                  ⭐ Confidence is more
                  important than perfection.
                </div>

              </div>

            </div>

          ) : (

            <div className="waiting-box">

              <h3>
                🎤 Waiting for your recording...
              </h3>

              <p>

                Record your voice and click
                <strong>
                  {" "}Submit Audio
                </strong>
                {" "}to receive AI feedback.

              </p>

            </div>

          )}

        </div>


        {/* =================================================
            REWARDS
        ================================================= */}

        <div className="lesson-card reward-card">

          <h2>
            🏆 Lesson Rewards
          </h2>


          <div className="reward-grid">

            <div className="reward-box">

              <h3>
                ⭐ XP
              </h3>

              <h1>
                {lesson.xp}
              </h1>

            </div>


            <div className="reward-box">

              <h3>
                🪙 Coins
              </h3>

              <h1>
                10
              </h1>

            </div>


            <div className="reward-box">

              <h3>
                🔥 Status
              </h3>

              <h1>

                {isAlreadyCompleted
                  ? "Completed"
                  : "Next Lesson"}

              </h1>

            </div>

          </div>

        </div>


        {/* =================================================
            COMPLETE
        ================================================= */}

        <div className="lesson-card">

          <button
            className="complete-btn"
            onClick={
              completeLesson
            }
            disabled={
              !audioSubmitted ||
              !quizSubmitted
            }
          >

            {isAlreadyCompleted
              ? "🔄 Finish Revision"
              : "⭐ Complete Lesson"}

          </button>


          {(
            !audioSubmitted ||
            !quizSubmitted
          ) && (

            <p
              style={{
                color: "#ef4444",
                fontSize: "14px",
                marginTop: "10px",
                textAlign: "center",
                fontWeight: "500"
              }}
            >

              ⚠️ You must complete and submit
              both:

              {!audioSubmitted &&
                " 🎤 Speaking Practice"}

              {!audioSubmitted &&
                !quizSubmitted &&
                " & "}

              {!quizSubmitted &&
                " 📝 Quiz"}

            </p>

          )}

        </div>


      </div>


      {/* =================================================
          COMPLETION POPUP
      ================================================= */}

      {lessonCompleted && (

        <div className="completion-popup">

          <div className="popup-card">

            <h1>

              🎉{" "}

              {isAlreadyCompleted
                ? "Revision Finished!"
                : "Congratulations!"}

            </h1>


            <h2>

              {isAlreadyCompleted
                ? "You revised"
                : "You completed"}

              <br />

              {lesson.title}

            </h2>


            {!isAlreadyCompleted ? (

              <>

                <p>

                  ⭐ XP Earned :
                  <strong>
                    {" "}{lesson.xp}
                  </strong>

                </p>


                <p>

                  🪙 Coins Earned :
                  <strong>
                    {" "}10
                  </strong>

                </p>


                <p>

                  🔓 Next lesson unlocked
                  successfully.

                </p>

              </>

            ) : (

              <p>

                ✅ Practice logged!
                Excellent job revising this
                material.

              </p>

            )}


            {/* =================================================
                NEXT LESSON BUTTON
            ================================================= */}

            {(() => {

              const currentIndex =
                languageLessons.findIndex(
                  (item) =>
                    Number(item.id) ===
                    Number(lesson.id)
                );


              const next =
                languageLessons[
                  currentIndex + 1
                ];


              if (next) {

                return (

                  <button
                    className="next-btn"
                    onClick={
                      nextLesson
                    }
                  >

                    ➜ Next Lesson

                  </button>

                );

              }


              return (

                <button
                  className="next-btn"
                  onClick={() =>
                    navigate(
                      "/certification"
                    )
                  }
                >

                  🏆 Start Certification

                </button>

              );

            })()}


            <button
              className="home-btn"
              onClick={() =>
                navigate("/speaking")
              }
            >

              🏠 Back to Speaking

            </button>


          </div>

        </div>

      )}

    </div>

  );

}


export default SpeakingLesson;
