import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

const SalesGraphs = () => {
  // Sample bar chart data: Monthly sales
  const salesData = [
    { month: "Jan", sales: 5000 },
    { month: "Feb", sales: 7000 },
    { month: "Mar", sales: 6000 },
    { month: "Apr", sales: 8000 },
    { month: "May", sales: 7500 },
    { month: "Jun", sales: 9000 },
    { month: "Jul", sales: 8500 },
    { month: "Aug", sales: 9500 },
    { month: "Sep", sales: 7000 },
    { month: "Oct", sales: 8000 },
    { month: "Nov", sales: 10000 },
    { month: "Dec", sales: 12000 },
  ];

  // Sample line chart data: Monthly revenue growth
  const revenueData = [
    { month: "Jan", revenue: 4000 },
    { month: "Feb", revenue: 6000 },
    { month: "Mar", revenue: 5500 },
    { month: "Apr", revenue: 7000 },
    { month: "May", revenue: 6800 },
    { month: "Jun", revenue: 8500 },
    { month: "Jul", revenue: 8000 },
    { month: "Aug", revenue: 9000 },
    { month: "Sep", revenue: 6500 },
    { month: "Oct", revenue: 7800 },
    { month: "Nov", revenue: 9500 },
    { month: "Dec", revenue: 11000 },
  ];

  return (
    <div className="space-y-8 p-6">
      {/* Bar Chart */}
      <div className="p-6 bg-white shadow text-xs rounded">
        <h2 className="text-sm font-bold mb-4">Monthly Sales</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={salesData}
            margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => `Ksh ${value}`} />
            <Bar dataKey="sales" fill="#4ade80" barSize={15} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Line Chart */}
      <div className="p-6 bg-white shadow rounded text-xs">
        <h2 className="text-sm font-bold mb-4">Monthly Revenue Growth</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart
            data={revenueData}
            margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => `Ksh ${value}`} />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="orange"
              strokeWidth={1}
              dot={{ r: 1 }}
              activeDot={{ r: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SalesGraphs;
