import React, { useEffect, useState } from "react";
import "../styles/Gamification.css";

function Gamification() {
  // ============================================================
  // CURRENT USER
  // ============================================================

  const currentUser = localStorage.getItem("currentUser");

  const users =
    JSON.parse(localStorage.getItem("users")) || {};

  const user =
    users[currentUser] || {};

  // ============================================================
  // USER PROGRESS
  // ============================================================

  const completedLessons =
    user.completedSpeakingLessons || [];

  const xp =
    Number(user.xp) || 0;

  const coins =
    Number(user.coins) || 0;

  const streak =
    Number(user.streak) || 0;

  const pronunciationScore =
    Number(user.pronunciationScore) || 0;

  // ============================================================
  // STATE
  // ============================================================

  const [earnedBadges, setEarnedBadges] =
    useState([]);

  const [earnedAchievements, setEarnedAchievements] =
    useState([]);

  // ============================================================
  // BADGES
  // ============================================================

  const badges = [
    {
      id: "bronze",
      icon: "🥉",
      title: "Bronze Learner",
      description:
        "Complete your first speaking lesson.",
      requirement:
        "Complete 1 lesson",
      condition:
        completedLessons.length >= 1
    },

    {
      id: "silver",
      icon: "🥈",
      title: "Silver Speaker",
      description:
        "Complete 10 speaking lessons.",
      requirement:
        "Complete 10 lessons",
      condition:
        completedLessons.length >= 10
    },

    {
      id: "gold",
      icon: "🥇",
      title: "Gold Master",
      description:
        "Complete 20 speaking lessons.",
      requirement:
        "Complete 20 lessons",
      condition:
        completedLessons.length >= 20
    },

    {
      id: "pronunciation",
      icon: "⭐",
      title: "Pronunciation Star",
      description:
        "Achieve an excellent pronunciation score.",
      requirement:
        "Pronunciation score 95%+",
      condition:
        pronunciationScore >= 95
    }
  ];

  // ============================================================
  // ACHIEVEMENTS
  // ============================================================

  const achievements = [
    {
      id: "first-lesson",
      icon: "🎯",
      title: "First Lesson Completed",
      description:
        "You completed your first speaking lesson.",
      progress:
        Math.min(completedLessons.length, 1),
      target: 1,
      condition:
        completedLessons.length >= 1
    },

    {
      id: "ten-lessons",
      icon: "📚",
      title: "10 Lessons Completed",
      description:
        "Complete ten speaking lessons.",
      progress:
        Math.min(completedLessons.length, 10),
      target: 10,
      condition:
        completedLessons.length >= 10
    },

    {
      id: "seven-day",
      icon: "🔥",
      title: "7-Day Streak",
      description:
        "Practice speaking for seven consecutive days.",
      progress:
        Math.min(streak, 7),
      target: 7,
      condition:
        streak >= 7
    },

    {
      id: "pronunciation-95",
      icon: "⭐",
      title: "Pronunciation Score Above 95%",
      description:
        "Achieve a pronunciation score of 95% or higher.",
      progress:
        Math.min(pronunciationScore, 95),
      target: 95,
      condition:
        pronunciationScore >= 95
    }
  ];

  // ============================================================
  // CHECK EARNED ITEMS
  // ============================================================

  useEffect(() => {
    setEarnedBadges(
      badges
        .filter((badge) => badge.condition)
        .map((badge) => badge.id)
    );

    setEarnedAchievements(
      achievements
        .filter(
          (achievement) =>
            achievement.condition
        )
        .map((achievement) => achievement.id)
    );
  }, [
    completedLessons.length,
    streak,
    pronunciationScore
  ]);

  // ============================================================
  // REWARD SYSTEM
  // ============================================================

  const rewardTarget = 300;

  const rewardProgress = Math.min(
    Math.round(
      (coins / rewardTarget) * 100
    ),
    100
  );

  // ============================================================
  // LEADERBOARD
  // ============================================================

  const leaderboard = [
    {
      rank: 1,
      name: currentUser || "You",
      xp: xp
    },
    {
      rank: 2,
      name: "Rahul",
      xp: 1100
    },
    {
      rank: 3,
      name: "Priya",
      xp: 980
    },
    {
      rank: 4,
      name: "Arjun",
      xp: 920
    }
  ];

  const sortedLeaderboard =
    [...leaderboard].sort(
      (a, b) => b.xp - a.xp
    );

  // ============================================================
  // RENDER
  // ============================================================

  return (
    <div className="gamification-page">

      {/* ======================================================
          HEADER
      ====================================================== */}

      <section className="gamification-header">

        <div>
          <span className="gamification-label">
            🎮 VOICELEARN AI
          </span>

          <h1>
            Gamification
          </h1>

          <p>
            Learn, practice, earn rewards and
            become a confident speaker.
          </p>
        </div>

        <div className="header-trophy">
          🏆
        </div>

      </section>

      {/* ======================================================
          SUMMARY
      ====================================================== */}

      <section className="gamification-summary">

        <div className="summary-card">
          <div className="summary-icon">
            ⭐
          </div>

          <div>
            <span>Total XP</span>
            <strong>{xp}</strong>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon">
            🪙
          </div>

          <div>
            <span>Coins</span>
            <strong>{coins}</strong>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon">
            🔥
          </div>

          <div>
            <span>Current Streak</span>
            <strong>{streak} Days</strong>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon">
            📚
          </div>

          <div>
            <span>Lessons</span>
            <strong>
              {completedLessons.length}
            </strong>
          </div>
        </div>

      </section>

      {/* ======================================================
          BADGES
      ====================================================== */}

      <section className="game-section">

        <div className="section-heading">

          <div>
            <span className="section-icon">
              🏅
            </span>

            <div>
              <h2>
                Badges
              </h2>

              <p>
                Collect badges as you improve
                your speaking skills.
              </p>
            </div>
          </div>

          <span className="earned-count">
            {earnedBadges.length}/{badges.length}
            {" "}Earned
          </span>

        </div>

        <div className="badges-grid">

          {badges.map((badge) => {

            const earned =
              earnedBadges.includes(
                badge.id
              );

            return (
              <div
                key={badge.id}
                className={
                  `badge-card ${
                    earned
                      ? "badge-earned"
                      : "badge-locked"
                  }`
                }
              >

                <div className="badge-icon">
                  {earned
                    ? badge.icon
                    : "🔒"}
                </div>

                <div className="badge-content">

                  <h3>
                    {badge.title}
                  </h3>

                  <p>
                    {badge.description}
                  </p>

                  <span className="badge-requirement">
                    {earned
                      ? "✓ Badge Earned"
                      : badge.requirement}
                  </span>

                </div>

              </div>
            );
          })}

        </div>

      </section>

      {/* ======================================================
          ACHIEVEMENTS
      ====================================================== */}

      <section className="game-section achievements-section">

        <div className="section-heading">

          <div>
            <span className="section-icon">
              🏆
            </span>

            <div>
              <h2>
                Achievements
              </h2>

              <p>
                Complete milestones throughout
                your learning journey.
              </p>
            </div>
          </div>

          <span className="earned-count">
            {earnedAchievements.length}/
            {achievements.length}
            {" "}Completed
          </span>

        </div>

        <div className="achievements-grid">

          {achievements.map(
            (achievement) => {

              const completed =
                earnedAchievements.includes(
                  achievement.id
                );

              let progressPercent = 0;

              if (
                achievement.target > 0
              ) {
                progressPercent =
                  Math.min(
                    Math.round(
                      (achievement.progress /
                        achievement.target) *
                        100
                    ),
                    100
                  );
              }

              return (
                <div
                  key={achievement.id}
                  className={
                    `achievement-card ${
                      completed
                        ? "achievement-completed"
                        : ""
                    }`
                  }
                >

                  <div
                    className={
                      `achievement-icon ${
                        completed
                          ? "icon-completed"
                          : ""
                      }`
                    }
                  >
                    {achievement.icon}
                  </div>

                  <div className="achievement-main">

                    <div className="achievement-title-row">

                      <h3>
                        {achievement.title}
                      </h3>

                      {completed && (
                        <span className="completed-badge">
                          ✓ Completed
                        </span>
                      )}

                    </div>

                    <p>
                      {achievement.description}
                    </p>

                    <div className="achievement-progress">

                      <div className="progress-top">

                        <span>
                          Progress
                        </span>

                        <strong>
                          {achievement.id ===
                            "pronunciation-95"
                            ? `${achievement.progress}% / 95%`
                            : `${achievement.progress}/${achievement.target}`}
                        </strong>

                      </div>

                      <div className="achievement-bar">

                        <div
                          className="achievement-fill"
                          style={{
                            width:
                              `${progressPercent}%`
                          }}
                        />

                      </div>

                    </div>

                  </div>

                  <div className="achievement-status">

                    {completed
                      ? "🏆"
                      : "🔒"}

                  </div>

                </div>
              );
            }
          )}

        </div>

      </section>

      {/* ======================================================
          LEADERBOARD
      ====================================================== */}

      <section className="game-section">

        <div className="section-heading">

          <div>
            <span className="section-icon">
              🏅
            </span>

            <div>
              <h2>
                Leaderboard
              </h2>

              <p>
                See how you compare with other
                learners.
              </p>
            </div>
          </div>

        </div>

        <div className="leaderboard-card">

          <div className="leaderboard-header">

            <span>
              Rank
            </span>

            <span>
              Learner
            </span>

            <span>
              XP
            </span>

          </div>

          {sortedLeaderboard.map(
            (player, index) => {

              const isCurrentUser =
                player.name ===
                (currentUser || "You");

              return (
                <div
                  key={index}
                  className={
                    `leaderboard-row ${
                      isCurrentUser
                        ? "current-player"
                        : ""
                    }`
                  }
                >

                  <div className="rank">

                    {index === 0
                      ? "🥇"
                      : index === 1
                      ? "🥈"
                      : index === 2
                      ? "🥉"
                      : index + 1}

                  </div>

                  <div className="player-name">

                    <span className="player-avatar">
                      {player.name
                        .charAt(0)
                        .toUpperCase()}
                    </span>

                    <strong>
                      {player.name}
                    </strong>

                    {isCurrentUser && (
                      <span className="you-label">
                        YOU
                      </span>
                    )}

                  </div>

                  <div className="player-xp">
                    ⭐ {player.xp} XP
                  </div>

                </div>
              );
            }
          )}

        </div>

      </section>

      {/* ======================================================
          REWARDS
      ====================================================== */}

      <section className="game-section">

        <div className="section-heading">

          <div>
            <span className="section-icon">
              🎁
            </span>

            <div>
              <h2>
                Rewards
              </h2>

              <p>
                Use your coins to unlock
                exciting learning rewards.
              </p>
            </div>
          </div>

        </div>

        <div className="rewards-card">

          <div className="reward-left">

            <div className="big-coin">
              🪙
            </div>

            <div>
              <span>
                Your Coins
              </span>

              <h2>
                {coins}
              </h2>
            </div>

          </div>

          <div className="reward-right">

            <div className="reward-title">
              🎯 Next Reward
            </div>

            <h3>
              Unlock Speaking Challenge
            </h3>

            <p>
              Collect {rewardTarget} coins
              to unlock your next challenge.
            </p>

            <div className="reward-progress">

              <div
                className="reward-fill"
                style={{
                  width:
                    `${rewardProgress}%`
                }}
              />

            </div>

            <div className="reward-progress-text">
              <span>
                {coins}/{rewardTarget} coins
              </span>

              <strong>
                {rewardProgress}%
              </strong>
            </div>

          </div>

        </div>

      </section>

      {/* ======================================================
          MOTIVATION
      ====================================================== */}

      <section className="gamification-motivation">

        <div className="motivation-icon">
          🚀
        </div>

        <div>

          <h2>
            Keep Going, Speaker!
          </h2>

          <p>
            Every lesson you complete brings
            you one step closer to becoming a
            confident English speaker.
          </p>

        </div>

      </section>

    </div>
  );
}

export default Gamification;