import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
} from "recharts";

const TemperatureBarChart = ({ forecast }) => {
  const chartData = forecast.map((day) => ({
    name: day.day,
    High: day.high,
    Low: day.low,
  }));

  return (
    <div className="temperature-chart-container">
      <h3 className="text-dark fw-bold mb-3">5-Day Temperature Overview</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData} barGap={8}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis unit="°C" />
          <Tooltip />
          <Legend />
          <Bar
            dataKey="High"
            fill="#f87171"
            radius={[8, 8, 0, 0]}
            animationDuration={1000}
          />
          <Bar
            dataKey="Low"
            fill="#60a5fa"
            radius={[8, 8, 0, 0]}
            animationDuration={1000}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TemperatureBarChart;
