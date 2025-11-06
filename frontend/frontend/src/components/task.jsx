import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/tasks/tasks", {
        withCredentials: true,
      });
      setTasks(res.data.data);
    } catch (error) {
      console.log("Failed to fetch tasks", error);
    } finally {
      setLoading(false);
    }
  };

  const addTask = () => navigate("/addtask");

  const handleDelete = async (id) => {
    const confirm = window.confirm("Are you sure you want to delete this task?");
    if (!confirm) return;

    try {
      await axios.delete(`http://localhost:5000/api/tasks/delete/${id}`, {
        withCredentials: true,
      });
      setTasks(tasks.filter((task) => task._id !== id));
    } catch (error) {
      console.log("Failed to delete task", error);
    }
  };

  const handleUpdate = (id) => navigate(`/updatetask/${id}`);

  // 🗓️ Format date to readable string (e.g. "25 Oct 2025")
  const formatDate = (dateString) => {
    if (!dateString) return "—";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-green-50 p-6">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-green-700">Task Management</h1>
          <button
            onClick={addTask}
            className="px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition"
          >
            + Add Task
          </button>
        </div>

        {loading ? (
          <p className="text-gray-500 text-center py-10">Loading tasks...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200 rounded-xl shadow-sm">
              <thead className="bg-green-100">
                <tr>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">Title</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">Description</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">Assigned To</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">Block</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">Start Date</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">Due Date</th>
                  <th className="py-3 px-4 text-center text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {tasks.length > 0 ? (
                  tasks.map((task, index) => (
                    <tr
                      key={task._id}
                      className={`${
                        index % 2 === 0 ? "bg-gray-50" : "bg-white"
                      } hover:bg-green-50 transition`}
                    >
                      <td className="py-3 px-4 text-sm text-gray-700">{task.title}</td>
                      <td className="py-3 px-4 text-sm text-gray-700">{task.description}</td>
                      <td className="py-3 px-4 text-sm text-gray-700">{task.assignedTo || "—"}</td>
                      <td className="py-3 px-4 text-sm text-gray-700">{task.block || "—"}</td>
                      <td
                        className={`py-3 px-4 text-sm font-medium ${
                          task.status === "completed"
                            ? "text-green-600"
                            : task.status === "pending"
                            ? "text-yellow-600"
                            : "text-blue-600"
                        }`}
                      >
                        {task.status}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-700">{formatDate(task.startDate)}</td>
                      <td className="py-3 px-4 text-sm text-gray-700">{formatDate(task.dueDate)}</td>
                      <td className="py-3 px-4 text-sm text-center flex gap-2 justify-center">
                        <button
                          onClick={() => handleUpdate(task._id)}
                          className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                        >
                          Update
                        </button>
                        <button
                          onClick={() => handleDelete(task._id)}
                          className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="py-6 text-center text-gray-500">
                      No tasks available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Tasks;
