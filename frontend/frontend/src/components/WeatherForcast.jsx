import { useState, useEffect } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function WeatherForecast() {
  const [weatherData, setWeatherData] = useState([]);
  const [insight, setInsight] = useState("");

  useEffect(() => {
    fetchWeather();
  }, []);

  const fetchWeather = async () => {
    try {
      const res = await axios.get(
        "https://api.open-meteo.com/v1/forecast?latitude=-1.286389&longitude=36.817223&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=Africa/Nairobi"
      );

      const daily = res.data.daily.time.map((date, i) => ({
        date: new Date(date).toLocaleDateString("en-US", { weekday: "short" }),
        tempMax: res.data.daily.temperature_2m_max[i],
        tempMin: res.data.daily.temperature_2m_min[i],
        rain: res.data.daily.precipitation_sum[i],
      }));

      setWeatherData(daily);

      // 🧠 Simple "AI" insight (we can enhance later)
      const avgTemp =
        daily.reduce((acc, d) => acc + (d.tempMax + d.tempMin) / 2, 0) / daily.length;

      let insightText = "";
      if (avgTemp > 28) {
        insightText = "🔥 Expect a hot week ahead — stay hydrated!";
      } else if (avgTemp < 18) {
        insightText = "❄️ Cooler temperatures are expected this week — dress warmly!";
      } else {
        insightText = "🌤️ Mild and pleasant weather expected for most of the week.";
      }

      setInsight(insightText);
    } catch (err) {
      console.error("Error fetching weather:", err);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 text-xs mt-6 border border-gray-100">
      <h2 className="text-sm font-semibold text-gray-800 mb-4 flex items-center gap-2">
        🌦️ Weekly Weather Forecast — Nairobi
      </h2>

      {/* Chart */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={weatherData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis unit="°C" />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="tempMax"
              stroke="#ef4444"
              strokeWidth={1.2}
              dot={{ r: 2 }}
              name="Max Temp"
            />
            <Line
              type="monotone"
              dataKey="tempMin"
              stroke="#3b82f6"
              strokeWidth={1}
              dot={{ r: 2 }}
              name="Min Temp"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* AI Insight */}
      <div className="mt-5 bg-blue-50 border text-xs border-blue-100 text-blue-800 p-4 rounded-xl  flex items-start gap-2">
        💡 <span className="font-medium text-xs">AI Insight:</span> {insight}
      </div>
    </div>
  );
}
