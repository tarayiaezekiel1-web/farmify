import React from "react";
import { DollarSign, Truck, Clock, XCircle } from "lucide-react";

const SalesDashboard = () => {
  const stats = [
    { title: "Total Sales", value: "KSh 54,000", icon: <DollarSign className="text-green-600 w-6 h-6" /> },
    { title: "Delivered", value: "32 Orders", icon: <Truck className="text-blue-600 w-6 h-6" /> },
    { title: "Pending", value: "6 Orders", icon: <Clock className="text-yellow-500 w-6 h-6" /> },
    { title: "Cancelled", value: "2 Orders", icon: <XCircle className="text-red-500 w-6 h-6" /> },
  ];

  const salesData = [
    { id: "#001", product: "Maize", qty: "50kg", status: "Delivered", amount: "12,000", date: "Oct 20" },
    { id: "#002", product: "Wheat", qty: "40kg", status: "Pending", amount: "9,000", date: "Oct 21" },
    { id: "#003", product: "Beans", qty: "30kg", status: "Cancelled", amount: "7,000", date: "Oct 22" },
    { id: "#004", product: "Rice", qty: "60kg", status: "Delivered", amount: "15,000", date: "Oct 23" },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700";
      case "Pending":
        return "bg-yellow-100 text-yellow-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "";
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Sales Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-5 flex items-center shadow-sm hover:shadow-md transition"
          >
            <div className="p-3 bg-gray-100 rounded-full mr-4">{item.icon}</div>
            <div>
              <p className="text-sm text-gray-500">{item.title}</p>
              <p className="text-xl font-semibold text-gray-800">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white shadow-sm rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Orders</h2>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b text-gray-600 text-sm">
              <th className="py-2">Order ID</th>
              <th>Product</th>
              <th>Quantity</th>
              <th>Status</th>
              <th>Amount</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {salesData.map((order, index) => (
              <tr key={index} className="border-b hover:bg-gray-50">
                <td className="py-2">{order.id}</td>
                <td>{order.product}</td>
                <td>{order.qty}</td>
                <td>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </td>
                <td>KSh {order.amount}</td>
                <td>{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SalesDashboard;
