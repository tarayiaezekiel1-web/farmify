import React from "react";
import {
  Brain,
  CloudSun,
  Droplets,
  TrendingUp,
  Sprout,
  FileText,
  MessageSquare,
  Calculator,
  ShieldAlert,
  BarChart3,
  PieChart,
  Leaf,
} from "lucide-react";

const Ai = () => {
  const tools = [
    { icon: <CloudSun className="w-4 h-4 text-yellow-500" />, name: "Weather Forecasting" },
    { icon: <Droplets className="w-4 h-4 text-green-500" />, name: "Irrigation Optimization" },
    { icon: <TrendingUp className="w-4 h-4 text-orange-500" />, name: "Market Price Prediction" },
    { icon: <Sprout className="w-4 h-4 text-lime-500" />, name: "Soil & Fertilizer Recommendations" },
    { icon: <FileText className="w-4 h-4 text-indigo-500" />, name: "AI Report Generator" },
    { icon: <BarChart3 className="w-4 h-4 text-purple-500" />, name: "Yield Predictions" },
    { icon: <MessageSquare className="w-4 h-4 text-teal-500" />, name: "Farm Advice Chatbox" },
    { icon: <PieChart className="w-4 h-4 text-pink-500" />, name: "AI Block Analyzer" },
    { icon: <Calculator className="w-4 h-4 text-blue-500" />, name: "AI Accountant" },
    { icon: <ShieldAlert className="w-4 h-4 text-red-500" />, name: "AI Pest Guard" },
  ];

  return (
    <div className="text-xs p-5 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-200">
      <h5 className="text-sm pb-3 text-blue-700 font-semibold flex items-center gap-2 pl-2">
        <Brain className="w-4 h-4 text-blue-700" />
        AI Tools (Coming Soon)
      </h5>

      <ul className="pl-4 space-y-2 text-gray-700">
        {tools.map((tool, i) => (
          <li
            key={i}
            className="flex items-center gap-2 hover:text-blue-600 cursor-pointer"
          >
            {tool.icon}
            {tool.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Ai;
