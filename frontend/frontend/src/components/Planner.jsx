import { Plus, ClipboardList, Clock, CheckCircle2 } from "lucide-react";

export default function Planner() {
  return (
    <div className="p-6 bg-white min-h-screen space-y-8 ">
      {/* Header */}
      <div className="flex justify-between items-center text-xs">
        <div>
          <h1 className="text-3xl font-semibold text-gray-800">Farm Planner 🗓️</h1>
          <p className="text-gray-500 mt-1">
            Manage and schedule your farm activities efficiently.
          </p>
        </div>

        <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700">
          <Plus size={14} /> Add Task
        </button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-5 bg-green-50 border rounded-2xl shadow-sm flex items-center gap-3">
          <ClipboardList className="text-green-600" size={26} />
          <div>
            <p className=" text-gray-500 text-xs">Today's Tasks</p>
            <p className="font-semibold text-xs text-gray-800">5</p>
          </div>
        </div>

        <div className="p-5 bg-blue-50 border rounded-2xl shadow-sm  flex items-center gap-3">
          <Clock className="text-blue-600" size={26} />
          <div>
            <p className=" text-gray-500 text-xs">Upcoming Tasks</p>
            <p className="font-semibold text-xs text-gray-800">3</p>
          </div>
        </div>

        <div className="p-5 bg-yellow-50 border rounded-2xl shadow-sm flex items-center gap-3">
          <CheckCircle2 className="text-yellow-600" size={26} />
          <div>
            <p className=" text-gray-500 text-xs">Completed</p>
            <p className="font-semibold text-xs text-gray-800">12</p>
          </div>
        </div>
      </div>

      {/* Task Board */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* To Do */}
        <div className="p-4 bg-gray-50 border rounded-2xl shadow-sm">
          <h2 className="font-semibold text-gray-800 mb-3">To Do</h2>
          <div className="space-y-3">
            <div className="p-3 bg-white border rounded-xl text-xs shadow-sm">
              <p className="font-medium text-gray-800">Fertilize maize block</p>
              <p className="text-xs text-gray-500">Due: Tomorrow</p>
            </div>
            <div className="p-3 bg-white border rounded-xl text-xs shadow-sm">
              <p className="font-medium text-xs text-gray-800">Weed tomato field</p>
              <p className="text-xs text-gray-500">Due: Today</p>
            </div>
          </div>
        </div>

        {/* In Progress */}
        <div className="p-4 bg-gray-50 border rounded-2xl shadow-sm">
          <h2 className="font-semibold text-gray-800 mb-3">In Progress</h2>
          <div className="space-y-3">
            <div className="p-3 bg-white border rounded-xl shadow-sm">
              <p className="font-medium text-xs text-gray-800">Harvest kale section</p>
              <p className="text-xs text-gray-500">Started: Yesterday</p>
            </div>
          </div>
        </div>

        {/* Done */}
        <div className="p-4 bg-gray-50 border rounded-2xl shadow-sm">
          <h2 className="font-semibold text-gray-800 mb-3">Done</h2>
          <div className="space-y-3">
            <div className="p-3 bg-white border rounded-xl shadow-sm">
              <p className="font-medium text-gray-800 text-xs">Watered all blocks</p>
              <p className="text-xs text-gray-500">Completed: Today</p>
            </div>
            <div className="p-3 bg-white border rounded-xl shadow-sm">
              <p className="font-medium text-gray-800 text-xs">Pesticide applied</p>
              <p className="text-xs text-gray-500">Completed: 2 days ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
