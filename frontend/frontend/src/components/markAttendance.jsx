import { useEffect, useState } from "react";
import axios from "axios";

function AttendanceManager() {
  const [users, setUsers] = useState([]);
  const [marked, setMarked] = useState({}); // track marked users
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchUsers();
    fetchTodaysAttendance(); // fetch already marked users for today
  }, []);

  // Fetch all users
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users", {
        withCredentials: true,
      });
      setUsers(res.data.users || res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  // Fetch today's attendance to pre-mark buttons
  const fetchTodaysAttendance = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/attendance/today", {
        withCredentials: true,
      });
      // res.data: [{ user: userId, status: "present" }, ...]
      const todayMarked = {};
      res.data.forEach((record) => {
        todayMarked[record.user] = record.status;
      });
      setMarked(todayMarked);
    } catch (err) {
      console.error("Error fetching today's attendance:", err);
    }
  };

  // Mark or update attendance
  const mark = async (userId, status) => {
    try {
      let endpoint = marked[userId] ? "update" : "mark"; // if already marked, update
      const res = await axios.post(
        `http://localhost:5000/api/attendance/${endpoint}`,
        { userId, status },
        { withCredentials: true }
      );
      setMessage(res.data.message);

      // Update local state
      setMarked((prev) => ({ ...prev, [userId]: status }));
    } catch (err) {
      console.error("Error marking/updating attendance:", err);
      setMessage("Error marking/updating attendance");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Manager Attendance Panel</h2>
      {message && <p className="text-green-600 mb-2">{message}</p>}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 text-left">Employee</th>
            <th className="p-2 text-center">Mark/Update Attendance</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id} className="border-t">
              <td className="p-2">{u.username}</td>
              <td className="p-2 flex gap-2 justify-center">
                <button
                  onClick={() => mark(u._id, "present")}
                  className={`px-3 py-1 rounded ${
                    marked[u._id] === "present"
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-green-500 text-white hover:bg-green-600"
                  }`}
                >
                  Present
                </button>
                <button
                  onClick={() => mark(u._id, "absent")}
                  className={`px-3 py-1 rounded ${
                    marked[u._id] === "absent"
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-red-500 text-white hover:bg-red-600"
                  }`}
                >
                  Absent
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AttendanceManager;
