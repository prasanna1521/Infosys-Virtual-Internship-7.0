import React from "react";

const RewardCard = () => {
  return (
    <div className="card shadow p-3 mb-3">
      <h4>🎁 Rewards</h4>

      <p>💰 Coins : 250</p>

      <p>🎯 Next Reward : Unlock Speaking Challenge</p>

      <button className="btn btn-primary">
        Redeem Reward
      </button>
    </div>
  );
};

export default RewardCard;