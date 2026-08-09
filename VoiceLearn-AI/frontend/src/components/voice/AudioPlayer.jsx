import React from "react";

const AudioPlayer = ({ audioURL }) => {
  if (!audioURL) return null;

  return (
    <div className="mt-3">
      <audio controls src={audioURL}></audio>
    </div>
  );
};

export default AudioPlayer;