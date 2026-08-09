import React from "react";

const Leaderboard = () => {
  const users = [
    { name: "Aila", xp: 1200 },
    { name: "Rahul", xp: 1100 },
    { name: "Priya", xp: 980 },
    { name: "Arjun", xp: 920 }
  ];

  return (
    <div className="card shadow p-3 mb-3">
      <h4>🏅 Leaderboard</h4>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Name</th>
            <th>XP</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{user.name}</td>
              <td>{user.xp}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Leaderboard;