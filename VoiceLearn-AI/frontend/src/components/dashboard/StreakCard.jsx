import React, { useEffect, useState } from "react";

const StreakCard = () => {
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    // 1. Get logged in user key
    const currentUser = localStorage.getItem("currentUser");
    
    // 2. Get all users data
    const users = JSON.parse(localStorage.getItem("users")) || {};
    
    // 3. Extract current user's object
    const user = users[currentUser] || {};

    // 4. Calculate streak (prefer user.streak, fallback to lessons count)
    const currentStreak = user.streak !== undefined 
      ? user.streak 
      : (user.completedSpeakingLessons?.length || 0);

    setStreak(currentStreak);
  }, []);

  return (
    <div className="card text-center shadow p-3">
      <h4>🔥 Streak</h4>
      <h2>{streak} {streak === 1 ? "Day" : "Days"}</h2>
    </div>
  );
};

export default StreakCard;