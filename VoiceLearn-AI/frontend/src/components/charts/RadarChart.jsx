import React from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
} from "recharts";

const data = [
  { skill: "Reading", value: 80 },
  { skill: "Writing", value: 75 },
  { skill: "Speaking", value: 65 },
  { skill: "Listening", value: 90 },
];

const MyRadarChart = () => {
  return (
    <RadarChart width={500} height={300} data={data}>
      <PolarGrid />
      <PolarAngleAxis dataKey="skill" />
      <Radar dataKey="value" fill="#8884d8" />
    </RadarChart>
  );
};

export default MyRadarChart;