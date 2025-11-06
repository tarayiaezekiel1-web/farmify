import React, { useEffect, useState } from "react";
import axios from "axios";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

const MarketDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/market");
        setData(res.data.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching market data:", error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p>Loading market data...</p>;

  // Transform data for Recharts
  const chartData = Object.entries(data).map(([key, value]) => ({
    name: key,
    value: value.value,
    year: value.year
  }));

  return (
    <div>
      <h2>Kenya Market Data Dashboard</h2>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip formatter={(val, name, props) => [`${val}`, name]} />
          <Bar dataKey="value" fill="#82ca9d" />
        </BarChart>
      </ResponsiveContainer>

      <h3>Raw Data</h3>
      <ul>
        {chartData.map((item) => (
          <li key={item.name}>
            {item.name}: {item.value} (Year: {item.year})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MarketDashboard;
