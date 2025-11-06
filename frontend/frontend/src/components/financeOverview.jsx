import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { month: "Jan", income: 1200, expenses: 800 },
  { month: "Feb", income: 1800, expenses: 1200 },
  { month: "Mar", income: 1500, expenses: 900 },
  { month: "Apr", income: 2100, expenses: 1300 },
  { month: "May", income: 2500, expenses: 1600 },
  { month: "Jun", income: 3000, expenses: 1900 },
];

export default function FinanceOverview() {
  const totalIncome = data.reduce((acc, d) => acc + d.income, 0);
  const totalExpenses = data.reduce((acc, d) => acc + d.expenses, 0);
  const profit = totalIncome - totalExpenses;

  const transactions = [
    { id: 1, name: "Fertilizer Purchase", type: "Expense", amount: 800, date: "Oct 10" },
    { id: 2, name: "Crop Sale - Maize", type: "Income", amount: 1500, date: "Oct 12" },
    { id: 3, name: "Tractor Rental", type: "Income", amount: 600, date: "Oct 14" },
    { id: 4, name: "Worker Payment", type: "Expense", amount: 400, date: "Oct 15" },
  ];

  return (
    <div className="p-6 space-y-6 bg-white rounded-2xl shadow-sm">
      {/* Top summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-gray-50 p-4 rounded-xl shadow flex flex-col">
          <span className="text-gray-500 text-sm">Total Income</span>
          <span className="text-2xl font-semibold text-green-600">Ksh {totalIncome.toLocaleString()}</span>
        </div>
        <div className="bg-gray-50 p-4 rounded-xl shadow flex flex-col">
          <span className="text-gray-500 text-sm">Total Expenses</span>
          <span className="text-2xl font-semibold text-red-600">Ksh {totalExpenses.toLocaleString()}</span>
        </div>
        <div className="bg-gray-50 p-4 rounded-xl shadow flex flex-col">
          <span className="text-gray-500 text-sm">Net Profit</span>
          <span className="text-2xl font-semibold text-blue-600">Ksh {profit.toLocaleString()}</span>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-gray-50 p-4 rounded-xl shadow">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Financial Trends</h2>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="income" stroke="#16a34a" strokeWidth={2} />
            <Line type="monotone" dataKey="expenses" stroke="#dc2626" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Transactions */}
      <div className="bg-gray-50 p-4 rounded-xl shadow">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Recent Transactions</h2>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-gray-500 text-sm border-b">
              <th className="py-2">Name</th>
              <th className="py-2">Type</th>
              <th className="py-2">Amount</th>
              <th className="py-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => (
              <tr key={t.id} className="border-b text-gray-700">
                <td className="py-2">{t.name}</td>
                <td className={`py-2 ${t.type === "Income" ? "text-green-600" : "text-red-600"}`}>
                  {t.type}
                </td>
                <td className="py-2">Ksh {t.amount.toLocaleString()}</td>
                <td className="py-2">{t.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
