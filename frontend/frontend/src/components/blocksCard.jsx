import React, { useEffect, useState } from "react";
import {
  Plus,
  BarChart3,
  Leaf,
  Apple,
  Sprout,
  CircleDot,
  MapPin,
  TrendingUp,
  Droplet,
  Bug,
  Brain,
  Truck,
  Users,
} from "lucide-react";

const blocksData = [
  {
    name: "Block A",
    crop: "Maize",
    plants: 1200,
    fruits: 800,
    ripe: 500,
    unripe: 300,
    location: "North Field",
    lastUpdated: "Oct 20, 2025",
  },
  {
    name: "Block B",
    crop: "Tomatoes",
    plants: 900,
    fruits: 640,
    ripe: 410,
    unripe: 230,
    location: "East Valley",
    lastUpdated: "Oct 22, 2025",
  },
  {
    name: "Block C",
    crop: "Bananas",
    plants: 1500,
    fruits: 1300,
    ripe: 900,
    unripe: 400,
    location: "South Farm",
    lastUpdated: "Oct 21, 2025",
  },
];

const alertsData = [
  {
    icon: <TrendingUp className="text-green-600" size={22} />,
    title: "1,200 fruits harvested today",
    desc: "Across Block A and B",
    color: "bg-green-50",
  },
  {
    icon: <Droplet className="text-blue-500" size={22} />,
    title: "Irrigation completed",
    desc: "Block C watered at 7:00 AM",
    color: "bg-blue-50",
  },
  {
    icon: <Bug className="text-red-500" size={22} />,
    title: "Pest treated successfully",
    desc: "Tomato block recovered",
    color: "bg-red-50",
  },
  {
    icon: <Brain className="text-indigo-600" size={22} />,
    title: "AI Suggestion",
    desc: "Irrigate Block D tomorrow morning",
    color: "bg-indigo-50",
  },
  {
    icon: <Truck className="text-orange-600" size={22} />,
    title: "Delivery ready",
    desc: "Bananas from Block C scheduled for transport",
    color: "bg-orange-50",
  },
  {
    icon: <Users className="text-purple-600" size={22} />,
    title: "Team Alpha finished weeding",
    desc: "Block B cleared successfully",
    color: "bg-purple-50",
  },
];

const Blocks = () => {
  const [currentAlertIndex, setCurrentAlertIndex] = useState(0);

  // Automatically rotate alerts every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAlertIndex((prevIndex) => (prevIndex + 1) % alertsData.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Calculate statistics
  const totalPlants = blocksData.reduce((sum, b) => sum + b.plants, 0);
  const totalFruits = blocksData.reduce((sum, b) => sum + b.fruits, 0);
  const totalRipe = blocksData.reduce((sum, b) => sum + b.ripe, 0);
  const totalUnripe = blocksData.reduce((sum, b) => sum + b.unripe, 0);

  const currentAlert = alertsData[currentAlertIndex];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Farm Blocks Overview</h1>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 transition">
            <Plus size={18} /> Add Block
          </button>
          <button className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-xl hover:bg-gray-100 transition">
            <BarChart3 size={18} /> View Analytics
          </button>
        </div>
      </div>

      {/* Statistics Summary Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white shadow-sm p-4 rounded-xl flex items-center gap-3 border border-gray-100">
          <Sprout className="text-green-600" size={22} />
          <div>
            <p className="text-sm text-gray-500">Total Plants</p>
            <p className="text-lg font-semibold text-gray-800">{totalPlants.toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-white shadow-sm p-4 rounded-xl flex items-center gap-3 border border-gray-100">
          <Apple className="text-red-500" size={22} />
          <div>
            <p className="text-sm text-gray-500">Total Fruits</p>
            <p className="text-lg font-semibold text-gray-800">{totalFruits.toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-white shadow-sm p-4 rounded-xl flex items-center gap-3 border border-gray-100">
          <Apple className="text-green-500" size={22} />
          <div>
            <p className="text-sm text-gray-500">Ripe Fruits</p>
            <p className="text-lg font-semibold text-gray-800">{totalRipe.toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-white shadow-sm p-4 rounded-xl flex items-center gap-3 border border-gray-100">
          <Apple className="text-yellow-500" size={22} />
          <div>
            <p className="text-sm text-gray-500">Unripe Fruits</p>
            <p className="text-lg font-semibold text-gray-800">{totalUnripe.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Live Rotating Alert */}
      <div
        className={`p-4 rounded-xl shadow-sm flex items-start gap-3 mb-8 transition-all duration-700 ${currentAlert.color}`}
      >
        <div className="p-2 bg-white rounded-full shadow-sm">{currentAlert.icon}</div>
        <div>
          <h3 className="text-sm font-semibold text-gray-800">{currentAlert.title}</h3>
          <p className="text-xs text-gray-500">{currentAlert.desc}</p>
        </div>
      </div>

      {/* Blocks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blocksData.map((block, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-sm p-5 hover:shadow-md transition-all border border-gray-100"
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <CircleDot className="text-green-600" size={18} /> {block.name}
              </h2>
              <p className="text-sm text-gray-500">{block.lastUpdated}</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-gray-700">
                <Leaf size={18} className="text-green-500" /> <span>Crop:</span>
                <span className="font-medium">{block.crop}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Sprout size={18} className="text-green-400" /> <span>Plants:</span>
                <span className="font-medium">{block.plants.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Apple size={18} className="text-red-400" /> <span>Total Fruits:</span>
                <span className="font-medium">{block.fruits.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Apple size={18} className="text-green-500" /> <span>Ripe:</span>
                <span className="font-medium">{block.ripe.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Apple size={18} className="text-yellow-500" /> <span>Unripe:</span>
                <span className="font-medium">{block.unripe.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <MapPin size={18} className="text-blue-400" /> <span>Location:</span>
                <span className="font-medium">{block.location}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blocks;
