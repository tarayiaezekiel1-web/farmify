import React from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const AnalyticsOverview = () => {
  // 🌾 Demo Data
  const yieldData = [
    { month: "Jan", maize: 400, wheat: 240 },
    { month: "Feb", maize: 380, wheat: 220 },
    { month: "Mar", maize: 500, wheat: 300 },
    { month: "Apr", maize: 460, wheat: 280 },
    { month: "May", maize: 520, wheat: 340 },
    { month: "Jun", maize: 610, wheat: 400 },
    { month: "Jul", maize: 700, wheat: 450 },
    { month: "Aug", maize: 680, wheat: 420 },
    { month: "Sep", maize: 750, wheat: 500 },
    { month: "Oct", maize: 800, wheat: 530 },
    { month: "Nov", maize: 820, wheat: 540 },
    { month: "Dec", maize: 880, wheat: 600 },
  ];

  const financeData = [
    { month: "Jan", revenue: 80000, expenses: 45000 },
    { month: "Feb", revenue: 70000, expenses: 40000 },
    { month: "Mar", revenue: 90000, expenses: 60000 },
    { month: "Apr", revenue: 85000, expenses: 50000 },
    { month: "May", revenue: 95000, expenses: 62000 },
    { month: "Jun", revenue: 110000, expenses: 70000 },
  ];

  return (
    <div className="p-6 bg-white min-h-screen">
      {/* Header */}
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Farm Analytics Overview
      </h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-gray-50 p-5 rounded-2xl shadow-sm border">
          <h2 className="text-gray-500 text-sm">Total Produce</h2>
          <p className="text-2xl font-semibold text-green-600 mt-2">12,450 kg</p>
        </div>
        <div className="bg-gray-50 p-5 rounded-2xl shadow-sm border">
          <h2 className="text-gray-500 text-sm">Average Yield / Acre</h2>
          <p className="text-2xl font-semibold text-blue-600 mt-2">460 kg</p>
        </div>
        <div className="bg-gray-50 p-5 rounded-2xl shadow-sm border">
          <h2 className="text-gray-500 text-sm">Active Farms</h2>
          <p className="text-2xl font-semibold text-purple-600 mt-2">38</p>
        </div>
        <div className="bg-gray-50 p-5 rounded-2xl shadow-sm border">
          <h2 className="text-gray-500 text-sm">Profit Growth</h2>
          <p className="text-2xl font-semibold text-emerald-600 mt-2">+23%</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Line Chart */}
        <div className="bg-gray-50 p-6 rounded-2xl shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            Crop Yield Trends (kg)
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={yieldData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="maize"
                stroke="#10b981"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="wheat"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="bg-gray-50 p-6 rounded-2xl shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            Revenue vs Expenses (KSh)
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={financeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="revenue" fill="#34d399" radius={[6, 6, 0, 0]} />
              <Bar dataKey="expenses" fill="#f87171" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsOverview;
