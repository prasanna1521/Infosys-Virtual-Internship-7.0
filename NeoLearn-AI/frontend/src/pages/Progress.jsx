import React, { useEffect, useState } from "react";
import "../styles/Progress.css";

function Progress() {

  const [xp, setXp] = useState(0);
  const [coins, setCoins] = useState(0);
  const [completed, setCompleted] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {

    const totalLessons = 60;

    const completedLessons =
      Number(localStorage.getItem("completedLessons")) || 0;

    const xpValue =
      Number(localStorage.getItem("xp")) || 0;

    const coinValue =
      Number(localStorage.getItem("coins")) || 0;

    setCompleted(completedLessons);
    setXp(xpValue);
    setCoins(coinValue);

    setProgress(
      Math.round(
        (completedLessons / totalLessons) * 100
      )
    );

  }, []);

  return (

    <div className="progress-page">

      <h1>📈 Learning Progress</h1>

      <div className="progress-card">

        <h3>Overall Progress</h3>

        <div className="progress-bar">

          <div
            className="progress-fill"
            style={{
              width: `${progress}%`
            }}
          ></div>

        </div>

        <h2>{progress}%</h2>

      </div>

      <div className="progress-grid">

        <div className="info-card">

          <h3>⭐ XP</h3>

          <h2>{xp}</h2>

        </div>

        <div className="info-card">

          <h3>🪙 Coins</h3>

          <h2>{coins}</h2>

        </div>

        <div className="info-card">

          <h3>📚 Lessons</h3>

          <h2>{completed}/60</h2>

        </div>

      </div>

      <div className="level-card">

        <h2>Current Level</h2>

        <h1>

          {

            progress < 30

            ? "Beginner"

            : progress < 70

            ? "Intermediate"

            : "Advanced"

          }

        </h1>

      </div>

    </div>

  );

}

export default Progress;