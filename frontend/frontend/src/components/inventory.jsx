import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function BlockPage() {
  const [blocks, setBlocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAllBlocks();
  }, []);

  // Fetch all farm blocks
  const fetchAllBlocks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/blocks/getallblocks", {
        withCredentials: true,
      });
      setBlocks(res.data.data || []);
    } catch (error) {
      console.error("Server error:", error);
      alert(error.response?.data?.message || "Failed to fetch blocks");
    } finally {
      setLoading(false);
    }
  };

  // Delete a block
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this block?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/blocks/deleteBlock/${id}`, {
        withCredentials: true,
      });
      setBlocks((prev) => prev.filter((block) => block._id !== id));
      alert("Block deleted successfully");
    } catch (error) {
      console.error("Delete error:", error);
      alert(error.response?.data?.message || "Failed to delete block");
    }
  };

  // Navigate to update block
  const handleUpdate = (id) => navigate(`/updateblock/${id}`);

  // Loading / empty states
  if (loading)
    return <h2 className="text-center mt-10 text-lg font-semibold">Loading blocks...</h2>;

  if (blocks.length === 0)
    return (
      <div className="text-center mt-10">
        <h3 className="text-gray-600 mb-4">No farm blocks available.</h3>
        <button
          onClick={() => navigate("/createblock")}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md"
        >
          + Add Block
        </button>
      </div>
    );

  return (
    <div className="p-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-3">
        <h1 className="text-2xl font-bold text-gray-800">🌾 Farm Blocks Inventory</h1>
        <button
          onClick={() => navigate("/createblock")}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md"
        >
          + Add New Block
        </button>
      </div>

      {/* Data Table */}
      <div className="overflow-x-auto shadow-lg rounded-lg border border-gray-200 bg-white">
        <table className="min-w-full text-sm">
          <thead className="bg-green-600 text-white sticky top-0">
            <tr>
              <th className="py-3 px-4 text-left">#</th>
              <th className="py-3 px-4 text-left">Block Number</th>
              <th className="py-3 px-4 text-left">Size</th>
              <th className="py-3 px-4 text-left">Crop</th>
              <th className="py-3 px-4 text-left">Crop Number</th>
              <th className="py-3 px-4 text-left">Variety</th>
              <th className="py-3 px-4 text-left">Planting Date</th>
              <th className="py-3 px-4 text-left">Harvest Date</th>
              <th className="py-3 px-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {blocks.map((block, index) => (
              <tr
                key={block._id}
                className="border-t hover:bg-green-50 transition-colors duration-200"
              >
                <td className="py-3 px-4">{index + 1}</td>
                <td className="py-3 px-4 font-medium">{block.blockNumber}</td>
                <td className="py-3 px-4">{block.size}</td>
                <td className="py-3 px-4">{block.crop}</td>
                <td className="py-3 px-4">{block.cropNumber}</td>
                <td className="py-3 px-4">{block.variety}</td>
                <td className="py-3 px-4">
                  {block.plantingDate
                    ? new Date(block.plantingDate).toLocaleDateString()
                    : "—"}
                </td>
                <td className="py-3 px-4">
                  {block.harvestDate
                    ? new Date(block.harvestDate).toLocaleDateString()
                    : "—"}
                </td>
                <td className="py-3 px-4 flex justify-center gap-3">
                  <button
                    onClick={() => handleUpdate(block._id)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => handleDelete(block._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default BlockPage;
