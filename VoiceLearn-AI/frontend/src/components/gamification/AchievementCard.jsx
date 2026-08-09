import React from "react";

const AchievementCard = () => {
  return (
    <div className="card shadow p-3 mb-3">
      <h4>🏆 Achievements</h4>

      <ul>
        <li>✅ First Lesson Completed</li>
        <li>✅ 10 Lessons Completed</li>
        <li>🔥 7-Day Streak</li>
        <li>⭐ Pronunciation Score Above 95%</li>
      </ul>
    </div>
  );
};

export default AchievementCard;