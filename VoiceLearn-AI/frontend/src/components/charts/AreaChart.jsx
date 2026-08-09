import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  { week: "W1", hours: 2 },
  { week: "W2", hours: 5 },
  { week: "W3", hours: 8 },
  { week: "W4", hours: 10 },
];

const MyAreaChart = () => {
  return (
    <AreaChart width={500} height={250} data={data}>
      <XAxis dataKey="week" />
      <YAxis />
      <Tooltip />
      <Area dataKey="hours" fill="#82ca9d" />
    </AreaChart>
  );
};

export default MyAreaChart;