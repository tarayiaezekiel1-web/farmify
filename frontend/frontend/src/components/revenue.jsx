import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { FaTrashAlt, FaEdit } from "react-icons/fa";

function Revenues() {
  const [revenues, setRevenues] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRevenues();
  }, []);

  const fetchRevenues = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/revenues/", {
        withCredentials: true,
      });
      setRevenues(res.data.data);
    } catch (error) {
      toast.error("Failed to fetch revenues");
      console.error("Server error", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/revenues/${id}`, {
        withCredentials: true,
      });
      setRevenues(revenues.filter((revenue) => revenue._id !== id));
      toast.success("Revenue deleted successfully");
    } catch (error) {
      toast.error("Failed to delete revenue");
      console.error("Server error", error);
    }
  };

  const handleUpdate = (id) => {
    navigate(`/updaterevenue/${id}`);
  };

  const handleAdd = () => {
    navigate("/addrevenue");
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Revenue Records</h2>
        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          + Add Revenue
        </button>
      </div>

      {revenues.length === 0 ? (
        <p className="text-gray-500 text-center">No revenue records available.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 rounded-lg shadow-sm">
            <thead className="bg-gray-100 text-gray-700 text-xs">
              <tr>
                <th className="px-4 py-2 border">#</th>
                <th className="px-4 py-2 border">Title</th>
                <th className="px-4 py-2 border">Amount</th>
                <th className="px-4 py-2 border">Quantity</th>
                <th className="px-4 py-2 border">Category</th>
                <th className="px-4 py-2 border">Date</th>
                <th className="px-4 py-2 border">Notes</th>
                <th className="px-4 py-2 border text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {revenues.map((revenue, index) => (
                <tr
                  key={revenue._id}
                  className="hover:bg-gray-50 transition-colors text-xs"
                >
                  <td className="px-4 py-2 border text-center">{index + 1}</td>
                  <td className="px-4 py-2 border">{revenue.title}</td>
                  <td className="px-4 py-2 border">{revenue.amount}</td>
                  <td className="px-4 py-2 border">{revenue.quantity}</td>
                  <td className="px-4 py-2 border">{revenue.category}</td>
                  <td className="px-4 py-2 border">
                    {new Date(revenue.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </td>
                  <td className="px-4 py-2 border">{revenue.notes}</td>
                  <td className="px-4 py-2 border text-center">
                    <button
                      onClick={() => handleUpdate(revenue._id)}
                      className="text-blue-600 hover:text-blue-800 mx-2"
                      title="Edit"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(revenue._id)}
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

export default Revenues;
