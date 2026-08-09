import React from "react";
import {
  PieChart,
  Pie,
  Tooltip,
} from "recharts";

const data = [
  { name: "Completed", value: 70 },
  { name: "Pending", value: 30 },
];

const MyPieChart = () => {
  return (
    <PieChart width={400} height={250}>
      <Pie
        data={data}
        dataKey="value"
        outerRadius={80}
        fill="#8884d8"
        label
      />
      <Tooltip />
    </PieChart>
  );
};

export default MyPieChart;