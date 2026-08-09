import React, { useState, useRef } from "react";

const VoiceRecorder = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState("");

  const mediaRecorderRef = useRef(null);
  const audioChunks = useRef([]);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: true,
    });

    const mediaRecorder = new MediaRecorder(stream);

    mediaRecorderRef.current = mediaRecorder;

    audioChunks.current = [];

    mediaRecorder.ondataavailable = (event) => {
      audioChunks.current.push(event.data);
    };

    mediaRecorder.onstop = () => {
      const audioBlob = new Blob(audioChunks.current, {
        type: "audio/wav",
      });

      const url = URL.createObjectURL(audioBlob);

      setAudioURL(url);
    };

    mediaRecorder.start();

    setIsRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();

    setIsRecording(false);
  };

  return (
    <div className="card p-4">
      <h3>🎤 Voice Recorder</h3>

      {!isRecording ? (
        <button
          className="btn btn-success"
          onClick={startRecording}
        >
          Start Recording
        </button>
      ) : (
        <button
          className="btn btn-danger"
          onClick={stopRecording}
        >
          Stop Recording
        </button>
      )}

      {audioURL && (
        <audio
          controls
          className="mt-3"
          src={audioURL}
        />
      )}
    </div>
  );
};

export default VoiceRecorder;