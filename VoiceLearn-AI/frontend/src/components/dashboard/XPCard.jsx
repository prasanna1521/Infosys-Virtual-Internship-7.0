import React, { useEffect, useState } from "react";

const XPCard = () => {
  const [xp, setXp] = useState(0);

  useEffect(() => {
    // 1. Get logged in user key
    const currentUser = localStorage.getItem("currentUser");
    
    // 2. Get all users data
    const users = JSON.parse(localStorage.getItem("users")) || {};
    
    // 3. Extract current user's object
    const user = users[currentUser] || {};

    // 4. Read user's XP value (fallback to 0)
    setXp(user.xp || 0);
  }, []);

  return (
    <div className="card text-center shadow p-3">
      <h4>⭐ XP</h4>
      <h2>{xp}</h2>
    </div>
  );
};

export default XPCard;
