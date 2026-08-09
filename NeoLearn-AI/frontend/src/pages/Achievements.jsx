import React from "react";
import "../styles/Achievements.css";

function Achievements() {

 const currentUser = localStorage.getItem("currentUser");

const users =
  JSON.parse(localStorage.getItem("users")) || {};

const user = users[currentUser] || {};

const completed = user.completedLessons || 0;

const xp = user.xp || 0;
  const badges = [

    {
      title: "🥉 Bronze Learner",
      condition: completed >= 5,
      description: "Complete 5 Lessons"
    },

    {
      title: "🥈 Silver Learner",
      condition: completed >= 15,
      description: "Complete 15 Lessons"
    },

    {
      title: "🥇 Gold Learner",
      condition: completed >= 30,
      description: "Complete 30 Lessons"
    },

    {
      title: "💎 Diamond Learner",
      condition: completed >= 50,
      description: "Complete 50 Lessons"
    },

    {
      title: "⭐ XP Master",
      condition: xp >= 500,
      description: "Earn 500 XP"
    }

  ];

  return (

    <div className="achievement-page">

      <h1>🏆 Achievements</h1>

      <div className="achievement-grid">

        {

          badges.map((badge,index)=>(

            <div
              key={index}
              className={
                badge.condition
                  ? "achievement-card unlocked"
                  : "achievement-card locked"
              }
            >

              <h2>{badge.title}</h2>

              <p>{badge.description}</p>

              <h3>

                {

                  badge.condition

                  ? "✅ Unlocked"

                  : "🔒 Locked"

                }

              </h3>

            </div>

          ))

        }

      </div>

    </div>

  );

}

export default Achievements;