import React, { useState } from "react";

function VoiceRecorder({ lessonText, onAnalysisComplete }) {
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);

  // Simulated recording handlers
  const startRecording = () => {
    setIsRecording(true);
  };

  const stopRecording = () => {
    setIsRecording(false);
    // Simulating recorded audio output
    setAudioUrl("dummy-audio-url");
  };

  const handleSubmit = () => {
    // Mock analysis payload returned to SpeakingLesson parent
    const mockAnalysis = {
      transcript: lessonText,
      pronunciationScore: 88,
      fluency: 85,
      confidence: 90,
      suggestions: [
        "Clear pronunciation overall.",
        "Slightly slow down on 'Nice to meet you'."
      ]
    };

    onAnalysisComplete(mockAnalysis);
  };

  return (
    <div className="voice-container">
      <h3>🎤 Voice Recorder</h3>

      <div className="recorder-controls">
        {!isRecording ? (
          <button className="record-btn" onClick={startRecording}>
            🔴 Start Recording
          </button>
        ) : (
          <button className="stop-btn" onClick={stopRecording}>
            ⏹️ Stop Recording
          </button>
        )}
      </div>

      {audioUrl && (
        <div className="audio-preview">
          <audio controls src={audioUrl} className="audio-player" />
          
          {/* ================= SUBMIT BUTTON ================= */}
          <button className="submit-btn" onClick={handleSubmit}>
            📤 Submit Audio
          </button>
        </div>
      )}
    </div>
  );
}

export default VoiceRecorder;