import React from "react";

import MyLineChart from "../charts/LineChart";
import MyBarChart from "../charts/BarChart";
import MyPieChart from "../charts/PieChart";
import MyRadarChart from "../charts/RadarChart";
import MyAreaChart from "../charts/AreaChart";
import GaugeChart from "../charts/GaugeChart";

const DashboardCharts = () => {
  return (
    <div className="container mt-4">

      <MyLineChart />

      <br />

      <MyBarChart />

      <br />

      <MyPieChart />

      <br />

      <MyRadarChart />

      <br />

      <MyAreaChart />

      <br />

      <GaugeChart />

    </div>
  );
};

export default DashboardCharts;