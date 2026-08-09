
import { Routes, Route, useLocation } from "react-router-dom";

// ==========================================
// COMMON COMPONENTS
// ==========================================

import Navbar from "./components/common/Navbar";
import Sidebar from "./components/common/Sidebar";
import Footer from "./components/common/Footer";


// ==========================================
// PAGES
// ==========================================

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Profile from "./pages/Profile";

import SpeakingPractice from "./pages/SpeakingPractice";
import SpeakingLesson from "./pages/SpeakingLesson";

import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";
import Gamification from "./pages/Gamification";

import ForgotPassword from "./pages/ForgotPassword";

import VoiceLearning from "./pages/VoiceLearning";

import Lessons from "./pages/Lessons";
import LessonDetails from "./pages/LessonDetails";

import AudioRecorder from "./pages/AudioRecorder";
import WritingSpace from "./pages/WritingSpace";
import AIFeedback from "./pages/AIFeedback";

import InterviewPractice from "./pages/InterviewPractice";
import Certification from "./pages/Certification";

import LanguageSelection from "./pages/LanguageSelection";


// ==========================================
// APP
// ==========================================

function App() {

  const location = useLocation();


  // ========================================
  // HIDE NAVBAR / SIDEBAR / FOOTER
  // ON AUTHENTICATION PAGES
  // ========================================

  const hideLayout =
    location.pathname === "/" ||
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/forgot-password";


  return (
    <>

      {/* ====================================
          NAVBAR
      ==================================== */}

      {!hideLayout && <Navbar />}


      <div className="d-flex">

        {/* ==================================
            SIDEBAR
        ================================== */}

        {!hideLayout && <Sidebar />}


        {/* ==================================
            MAIN CONTENT
        ================================== */}

        <div className="container-fluid p-4">

          <Routes>

            {/* =================================
                AUTHENTICATION
            ================================= */}

            <Route
              path="/"
              element={<Login />}
            />

            <Route
              path="/login"
              element={<Login />}
            />

            <Route
              path="/register"
              element={<Register />}
            />

            <Route
              path="/forgot-password"
              element={<ForgotPassword />}
            />


            {/* =================================
                HOME
            ================================= */}

            <Route
              path="/home"
              element={<Home />}
            />


            <Route
          path="/profile"
          element={<Profile />}
        />


            {/* =================================
                LANGUAGE SELECTION
            ================================= */}

            <Route
              path="/language"
              element={<LanguageSelection />}
            />


            {/* =================================
                SPEAKING PRACTICE
            ================================= */}

            {/* Main route used after language selection */}

            <Route
              path="/speaking-practice"
              element={<SpeakingPractice />}
            />

            {/* Existing /speaking route kept
                so old navigation will also work */}

            <Route
              path="/speaking"
              element={<SpeakingPractice />}
            />

            {/* Existing /practice route kept */}

            <Route
              path="/practice"
              element={<SpeakingPractice />}
            />


            {/* =================================
                SPEAKING LESSON
            ================================= */}

            <Route
              path="/speaking-lesson/:id"
              element={<SpeakingLesson />}
            />


            {/* =================================
                AI INTERVIEW
            ================================= */}

            <Route
              path="/interview-practice"
              element={<InterviewPractice />}
            />


            {/* =================================
                CERTIFICATION
            ================================= */}

            <Route
              path="/certification"
              element={<Certification />}
            />


            {/* =================================
                AI FEEDBACK
            ================================= */}

            <Route
              path="/ai-feedback"
              element={<AIFeedback />}
            />


            {/* =================================
                LESSONS
            ================================= */}

            <Route
              path="/lessons"
              element={<Lessons />}
            />

            <Route
              path="/lesson/:id"
              element={<LessonDetails />}
            />


            {/* =================================
                AUDIO TASK
            ================================= */}

            <Route
              path="/audio-task"
              element={
                <AudioRecorder
                  audioPrompt="Please read the sentence aloud: 'The quick brown fox jumps over the lazy dog.'"
                  onRecordingComplete={(blob) =>
                    console.log(
                      "Audio Recorded:",
                      blob
                    )
                  }
                />
              }
            />


            {/* =================================
                WRITING TASK
            ================================= */}

            <Route
              path="/writing-task"
              element={
                <WritingSpace
                  writingInputPrompt="Write a short essay about your favorite technology and how it helps you in daily life."
                  onWritingSubmit={(text) =>
                    console.log(
                      "Writing Submitted:",
                      text
                    )
                  }
                />
              }
            />


            {/* =================================
                DASHBOARD
            ================================= */}

            <Route
              path="/dashboard"
              element={<Dashboard />}
            />


            {/* =================================
                VOICE LEARNING
            ================================= */}

            <Route
              path="/voice-learning"
              element={<VoiceLearning />}
            />


            {/* =================================
                REPORTS
            ================================= */}

            <Route
              path="/reports"
              element={<Reports />}
            />


            {/* =================================
                GAMIFICATION
            ================================= */}

            <Route
              path="/gamification"
              element={<Gamification />}
            />

          </Routes>

        </div>

      </div>


      {/* ======================================
          FOOTER
      ====================================== */}

      {!hideLayout && <Footer />}

    </>
  );
}


export default App;