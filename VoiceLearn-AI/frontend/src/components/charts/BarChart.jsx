import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  { lesson: "L1", completed: 2 },
  { lesson: "L2", completed: 4 },
  { lesson: "L3", completed: 3 },
  { lesson: "L4", completed: 5 },
];

const MyBarChart = () => {
  return (
    <BarChart width={500} height={250} data={data}>
      <XAxis dataKey="lesson" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="completed" fill="#82ca9d" />
    </BarChart>
  );
};

export default MyBarChart;