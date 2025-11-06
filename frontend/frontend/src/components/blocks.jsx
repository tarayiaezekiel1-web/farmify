import axios from "axios";
import { useEffect, useState } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

function BlockPage() {
  const [blocks, setBlocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAllBlocks();
  }, []);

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

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this block?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/blocks/deleteBlock/${id}`, {
        withCredentials: true,
      });
      setBlocks((prevBlocks) => prevBlocks.filter((block) => block._id !== id));
      alert("Block deleted successfully");
    } catch (error) {
      console.error("Delete error:", error);
      alert(error.response?.data?.message || "Failed to delete block");
    }
  };

  const handleUpdate = (id) => {
    navigate(`/updateblock/${id}`);
  };

  if (loading) return <h2 className="text-center mt-6 text-lg font-semibold">Loading blocks...</h2>;
  if (blocks.length === 0) return <h3 className="text-center mt-6 text-gray-600">No farm blocks available.</h3>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">Farm Blocks</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 rounded-lg shadow-sm">
          <thead >
            <tr className="text-sm font-semibold tracking-tighter">
              <th className="  px-4 text-left">#</th>
              <th className="px-4 text-left">Block Number</th>
              <th className=" px-4 text-left">Size</th>
              <th className=" px-4 text-left">Crop</th>
              <th className=" px-4 text-left">Crop Number</th>
              <th className="px-4 text-left">Variety</th>
               <th className="px-4 text-left">supervisor</th>
                <th className="px-4 text-left">notes</th>
                 <th className="px-4 text-left">status</th>
              <th className="px-4 text-left">Planting Date</th>
              <th className="px-4 text-left">Harvest Date</th>
              <th className="px-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {blocks.map((block, index) => (
              <tr
                key={block._id}
                className="border-t hover:bg-green-50 transition-colors duration-200"
              >
                <td className="text-xs py-2 px-4">{index + 1}</td>
                <td className="text-xs py-2 px-4">{block.blockNumber}</td>
                <td className="py-2 text-xs px-4">{block.size}</td>
                <td className="py-2 text-xs px-4">{block.crop}</td>
                <td className="py-2 text-xs px-4">{block.cropNumber}</td>
                <td className="py-2 text-xs px-4">{block.variety}</td>
                <td className="py-2 text-xs px-4">{block.supervisor}</td>
                  <td className="py-2 text-xs px-4">{block.notes}</td>
                   <td className="py-2 text-xs px-4">{block.status}</td>
                 
                <td className="py-2 text-xs px-4">
  {new Date(block.plantingDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })}
</td>

<td className="py-2 text-xs px-4">
  {new Date(block.harvestDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })}
</td>


                <td className="py-2 px-4 flex justify-center gap-3">
                  <button
                    onClick={() => handleUpdate(block._id)}
                    className="h-2 w-2"
                  >
                    <FiEdit/>
                  </button>
                  <button
                    onClick={() => handleDelete(block._id)}
                    className="h-3 w-3"
                  >
                    <FiTrash2/>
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
