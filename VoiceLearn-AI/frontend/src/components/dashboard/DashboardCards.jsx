import React from "react";
import XPCard from "./XPCard";
import StreakCard from "./StreakCard";
import ProgressCard from "./ProgressCard";
import SkillCard from "./SkillCard";

const DashboardCards = () => {
  return (
    <div className="container">

      <div className="row">

        <div className="col-md-3">
          <XPCard />
        </div>

        <div className="col-md-3">
          <StreakCard />
        </div>

        <div className="col-md-3">
          <ProgressCard />
        </div>

        <div className="col-md-3">
          <SkillCard />
        </div>

      </div>
    </div>
  );
};

export default DashboardCards;