import React from "react";

const EquipmentDashboard = () => {
  // 🧰 Demo Equipment Data
  const equipmentList = [
    {
      id: 1,
      name: "John Deere Tractor",
      type: "Tractor",
      status: "Available",
      rate: "KSh 5,000/day",
    },
    {
      id: 2,
      name: "Kubota Harvester",
      type: "Harvester",
      status: "Rented",
      rate: "KSh 8,500/day",
    },
    {
      id: 3,
      name: "Plough Set",
      type: "Plough",
      status: "Available",
      rate: "KSh 2,000/day",
    },
    {
      id: 4,
      name: "Fertilizer Spreader",
      type: "Spreader",
      status: "Maintenance",
      rate: "KSh 1,500/day",
    },
    {
      id: 5,
      name: "Seed Planter",
      type: "Planter",
      status: "Available",
      rate: "KSh 3,200/day",
    },
  ];

  return (
    <div className="p-6 bg-white min-h-screen">
      {/* Header */}
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Equipment Management
      </h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-gray-50 p-5 rounded-2xl shadow-sm border">
          <h2 className="text-gray-500 text-sm">Available Equipment</h2>
          <p className="text-2xl font-semibold text-green-600 mt-2">3</p>
        </div>
        <div className="bg-gray-50 p-5 rounded-2xl shadow-sm border">
          <h2 className="text-gray-500 text-sm">Rented Out</h2>
          <p className="text-2xl font-semibold text-blue-600 mt-2">1</p>
        </div>
        <div className="bg-gray-50 p-5 rounded-2xl shadow-sm border">
          <h2 className="text-gray-500 text-sm">Under Maintenance</h2>
          <p className="text-2xl font-semibold text-orange-500 mt-2">1</p>
        </div>
        <div className="bg-gray-50 p-5 rounded-2xl shadow-sm border">
          <h2 className="text-gray-500 text-sm">Total Equipment</h2>
          <p className="text-2xl font-semibold text-purple-600 mt-2">5</p>
        </div>
      </div>

      {/* Equipment Table */}
      <div className="bg-gray-50 p-6 rounded-2xl shadow-sm border">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-700">
            Equipment Inventory
          </h3>
          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm">
            + Add Equipment
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-left text-sm text-gray-600">
                <th className="p-3 border-b">#</th>
                <th className="p-3 border-b">Equipment Name</th>
                <th className="p-3 border-b">Type</th>
                <th className="p-3 border-b">Status</th>
                <th className="p-3 border-b">Rate</th>
              </tr>
            </thead>
            <tbody>
              {equipmentList.map((item, index) => (
                <tr
                  key={item.id}
                  className="hover:bg-gray-100 text-sm text-gray-700"
                >
                  <td className="p-3 border-b">{index + 1}</td>
                  <td className="p-3 border-b font-medium">{item.name}</td>
                  <td className="p-3 border-b">{item.type}</td>
                  <td className="p-3 border-b">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        item.status === "Available"
                          ? "bg-green-100 text-green-700"
                          : item.status === "Rented"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="p-3 border-b">{item.rate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EquipmentDashboard;
