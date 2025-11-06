import axios from "axios";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function UpdateExpenses() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");

  const navigate = useNavigate();
  const { id } = useParams();

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5000/api/expenses/${id}`,
        { title, category },
        { withCredentials: true }
      );
      alert("Expense updated successfully ✅");
      navigate("/expenses");
    } catch (error) {
      alert("Failed to update expense ❌");
      console.log("Server error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md transition-all hover:shadow-xl">
        <h2 className="text-xl font-semibold text-blue-700 mb-6 text-center">
          Update Expense
        </h2>

        <form onSubmit={handleUpdate} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Fertilizer Purchase"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Category
            </label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g. Seeds / Labor / Tools"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-200"
          >
            Update Expense
          </button>
        </form>
      </div>
    </div>
  );
}

export default UpdateExpenses;
