import React from "react";

const BadgeCard = () => {
  const badges = [
    "🥉 Bronze Learner",
    "🥈 Silver Speaker",
    "🥇 Gold Master",
    "⭐ Pronunciation Star"
  ];

  return (
    <div className="card shadow p-3 mb-3">
      <h4>🏅 Badges</h4>

      <ul className="list-group">
        {badges.map((badge, index) => (
          <li key={index} className="list-group-item">
            {badge}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BadgeCard;