import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { FaTrashAlt, FaEdit } from "react-icons/fa";

function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/expenses/all", {
        withCredentials: true,
      });
      setExpenses(res.data.data);
    } catch (error) {
      toast.error("Failed to fetch expenses");
      console.error("Server error", error);
    }
  };

  const handleAdd = () => {
    navigate("/addexpense");
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/expenses/${id}`, {
        withCredentials: true,
      });
      setExpenses(expenses.filter((expense) => expense._id !== id));
      toast.success("Expense deleted successfully");
    } catch (error) {
      toast.error("Failed to delete expense");
    }
  };

  const handleUpdate = (id) => {
    navigate(`/updateexpense/${id}`);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Expense List</h2>
        <button
          onClick={handleAdd}
          className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
        >
          + Add Expense
        </button>
      </div>

      {expenses.length === 0 ? (
        <p className="text-gray-500 text-center">No expenses found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 rounded-lg shadow-sm">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-2 border">#</th>
                <th className="px-4 py-2 border">Title</th>
                <th className="px-4 py-2 border">Amount</th>
                <th className="px-4 py-2 border">Category</th>
                <th className="px-4 py-2 border">Block</th>
                <th className="px-4 py-2 border">Date</th>
                <th className="px-4 py-2 border">Notes</th>
                <th className="px-4 py-2 border text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((expense, index) => (
                <tr
                  key={expense._id}
                  className="hover:bg-gray-50 transition-colors text-xs"
                >
                  <td className="px-4 py-2 border text-center">{index + 1}</td>
                  <td className="px-4  py-2 border">{expense.title}</td>
                  <td className="px-4 py-2 border">{expense.amount}</td>
                  <td className="px-4 py-2 border">{expense.category}</td>
                  <td className="px-4 py-2 border">{expense.block}</td>
                                 <td className="py-2 text-xs px-4">
  {new Date(expense.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })}
</td>
                  <td className="px-4 py-2 border">{expense.notes}</td>
                  <td className="px-4 py-2 border text-center">
                    <button
                      onClick={() => handleUpdate(expense._id)}
                      className="text-blue-600 hover:text-blue-800 mx-2"
                      title="Edit"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(expense._id)}
                      className="text-red-600 hover:text-red-800 mx-2"
                      title="Delete"
                    >
                      <FaTrashAlt />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Expenses;
