import { CloudSun, Droplets, BarChart3, Leaf, AlertTriangle, TrendingUp, CalendarDays } from "lucide-react";

export default function Brain() {
  return (
    <div className="p-6 space-y-8 bg-white min-h-screen">
      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold text-gray-800">Farmify Brain 🧠</h1>
        <p className="text-gray-500 mt-1 text-xs">
          Smart insights and analytics to help you make better farming decisions.
        </p>
      </div>

      {/* Insight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-6">
        <div className="p-5 bg-green-50 border rounded-2xl shadow-sm flex items-center gap-3">
          <CloudSun className="text-green-600" size={24} />
          <div>
            <p className=" text-gray-500  text-xs">Weather</p>
            <p className="font-semibold text-gray-800  text-xs">Sunny 28°C</p>
          </div>
        </div>

        <div className="p-5 bg-green-50 border rounded-2xl shadow-sm flex items-center gap-3">
          <Droplets className="text-green-600" size={24} />
          <div>
            <p className=" text-gray-500  text-xs">Irrigation</p>
            <p className="font-semibold text-gray-800  text-xs">Optimal 💧</p>
          </div>
        </div>

        <div className="p-5 bg-green-50 border rounded-2xl shadow-sm flex items-center gap-3">
          <BarChart3 className="text-green-600" size={24} />
          <div>
            <p className=" text-gray-500  text-xs">Yield Performance</p>
            <p className="font-semibold text-gray-800  text-xs">+12% this month</p>
          </div>
        </div>

        <div className="p-5 bg-green-50 border rounded-2xl shadow-sm flex items-center gap-3">
          <Leaf className="text-green-600" size={24} />
          <div>
            <p className=" text-gray-500 text-xs">Soil Health</p>
            <p className="font-semibold text-gray-800 text-xs">Healthy 🌱</p>
          </div>
        </div>
      </div>

      {/* Deep Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Crop Forecast */}
        <div className="p-6 bg-green-50 border rounded-2xl shadow-sm">
          <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
            <TrendingUp className="text-green-600 " /> <span className="text-sm">Crop Growth Forecast</span>
          </h2>
          <p className="mt-2 text-gray-600 text-xs">
            Based on your current conditions, maize yield is projected to rise by <b>10-15%</b> next month
            if watering and pest control remain consistent.
          </p>
        </div>

        {/* Pest Alert */}
        <div className="p-6 bg-red-50 border border-red-200 rounded-2xl shadow-sm">
          <h2 className="text-xl font-semibold text-red-700 flex items-center gap-2">
            <AlertTriangle className="text-red-600 h-4 w-4" /> <span className=" text-sm">Pest Alert</span>
          </h2>
          <p className="mt-2 text-gray-700  text-xs">
            Early signs of <b>maize stem borer</b> activity detected in your region. Consider monitoring
            crops and applying eco-friendly pesticides if needed.
          </p>
        </div>
      </div>

      {/* Smart Tip of the Day */}
      <div className="p-6 bg-green-100 border border-green-200 rounded-2xl shadow-sm">
        <h2 className="text-lg font-semibold text-green-700 flex items-center gap-2">
          <CalendarDays className="text-green-600 h-4 w-4" /> <span className=" text-xs">Smart Tip of the Day</span>
        </h2>
        <p className="mt-2 text-gray-800  text-xs">
          “Mulching can reduce soil evaporation by up to 50% and improve soil fertility over time.”
        </p>
      </div>
    </div>
  );
}
