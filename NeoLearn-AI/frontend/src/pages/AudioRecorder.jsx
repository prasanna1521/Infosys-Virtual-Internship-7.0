import React, { useState, useRef } from "react";
import "../styles/AudioRecorder.css";

function AudioRecorder({ audioPrompt, onRecordingComplete }) {
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState("");
  const [audioBlob, setAudioBlob] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const mediaRecorderRef = useRef(null);
  const audioChunks = useRef([]);

  const startRecording = async () => {
    try {
      setSubmitted(false);
      audioChunks.current = [];

      const stream =
        await navigator.mediaDevices.getUserMedia({
          audio: true,
        });

      const recorder = new MediaRecorder(stream);

      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          audioChunks.current.push(e.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(audioChunks.current, {
          type: "audio/webm",
        });

        setAudioBlob(blob);

        const url = URL.createObjectURL(blob);

        setAudioUrl(url);

        stream.getTracks().forEach((track) =>
          track.stop()
        );
      };

      recorder.start();

      setIsRecording(true);
    } catch (err) {
      alert("Please allow microphone permission.");
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    setIsRecording(false);
  };

  const submitRecording = () => {
    if (!audioBlob) {
      alert("Please record your voice first.");
      return;
    }

    if (onRecordingComplete) {
      onRecordingComplete(audioBlob);
    }

    setSubmitted(true);

    alert("Recording Submitted Successfully!");
  };

  return (
    <div className="audio-box">

      <h3>🎙️ Speaking Assessment</h3>

      <p className="audio-prompt">
        {audioPrompt}
      </p>

      {!isRecording ? (
        <button
          className="record-btn"
          onClick={startRecording}
        >
          🎤 Start Recording
        </button>
      ) : (
        <button
          className="stop-btn"
          onClick={stopRecording}
        >
          ⏹ Stop Recording
        </button>
      )}

      {audioUrl && (
        <div className="preview-section">

          <h4>▶ Preview Recording</h4>

          <audio controls src={audioUrl} />

          <button
            className="submit-audio-btn"
            onClick={submitRecording}
          >
            ✅ Submit Recording
          </button>

        </div>
      )}

      {submitted && (
        <div className="submitted-msg">
          ✅ Recording Submitted Successfully
        </div>
      )}

    </div>
  );
}

export default AudioRecorder;