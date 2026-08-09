import { Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import LanguageSelection from "./pages/LanguageSelection";
import LevelSelection from "./pages/LevelSelection";
import Assessment from "./pages/Assessment";

import Dashboard from "./pages/Dashboard";
import ContinueLearning from "./pages/ContinueLearning";
import QuizResult from "./pages/QuizResult";
import Lessons from "./pages/Lessons";
import LessonDetails from "./pages/LessonDetails";

import GenerateReport from "./pages/GenerateReport";
import Evaluation from "./pages/Evaluation";
import Report from "./pages/Report";
import AIFeedback from "./pages/AIFeedback";


import Quiz from "./pages/Quiz";
import Progress from "./pages/Progress";
import Achievements from "./pages/Achievements";
import Recommendations from "./pages/Recommendations";
import Settings from "./pages/Settings";
import ImportLessons from "./pages/ImportLessons";
// Components
import ProtectedRoute from "./components/ProtectedRoute";

import AudioRecorder from "./pages/AudioRecorder";
import WritingSpace from "./pages/WritingSpace";

function App() {
  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/register" element={<Signup />} />

      {/* Learning Flow */}
      <Route path="/language" element={<LanguageSelection />} />
      <Route path="/level" element={<LevelSelection />} />
      <Route path="/assessment" element={<Assessment />} />
      <Route path="/recommendations" element={<Recommendations />} />
      <Route path="/import" element={<ImportLessons />} />
      {/* Dashboard */}
      <Route path="/dashboard" element={<Dashboard />} />

      {/* Continue Learning */}
      <Route path="/continue-learning" element={<ContinueLearning />} />

      <Route path="/generate-report" element={<GenerateReport />} />
      <Route path="/evaluation" element={<Evaluation />} />
      <Route path="/report" element={<Report />} />
      <Route path="/ai-feedback" element={<AIFeedback />} />


      {/* AI Lesson & Results */}
      <Route path="/quiz-result" element={<QuizResult />} />

      {/* 👇 కొత్తగా యాడ్ చేసిన Audio & Writing Routes */}
      <Route 
        path="/audio-task" 
        element={
          <AudioRecorder 
            audioPrompt="Please read the sentence aloud: 'The quick brown fox jumps over the lazy dog.'" 
            onRecordingComplete={(blob) => console.log("Audio Recorded:", blob)} 
          />
        } 
      />
      
      <Route 
        path="/writing-task" 
        element={
          <WritingSpace 
            writingInputPrompt="Write a short essay about your favorite technology and how it helps you in daily life." 
            onWritingSubmit={(text) => console.log("Writing Submitted:", text)} 
          />
        } 
      />

      {/* Lessons */}
      <Route path="/lessons" element={<Lessons />} />
      <Route path="/lesson/:id" element={<LessonDetails />} />

      {/* Quiz */}
      <Route
        path="/quiz"
        element={
          <ProtectedRoute>
            <Quiz />
          </ProtectedRoute>
        }
      />

      {/* Progress */}
      <Route
        path="/progress"
        element={
          <ProtectedRoute>
            <Progress />
          </ProtectedRoute>
        }
      />

      {/* Achievements */}
      <Route
        path="/achievements"
        element={
          <ProtectedRoute>
            <Achievements />
          </ProtectedRoute>
        }
      />

      {/* Settings */}
      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;