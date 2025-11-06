import axios from "axios";
import { useEffect, useState } from "react";

function Attendance() {
  const [attendances, setAttendances] = useState([]);
  const [filterDate, setFilterDate] = useState("");

  useEffect(() => {
    handleAttendance();
  }, []);

  const handleAttendance = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/attendance/viewattendance",
        { withCredentials: true }
      );
      setAttendances(res.data.data || []);
    } catch (error) {
      alert("Failed to fetch attendance");
      console.log("Internal server error:", error);
    }
  };

  const handleFilter = async () => {
    if (!filterDate) return handleAttendance(); // Reset if no date
    try {
      const res = await axios.get(
        `http://localhost:5000/api/attendance/date/${filterDate}`,
        { withCredentials: true }
      );
      setAttendances(res.data.data || []);
    } catch (error) {
      alert("No records found for this date");
      setAttendances([]);
      console.error("Filter error:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    try {
      await axios.delete(
        `http://localhost:5000/api/attendance/${id}`,
        { withCredentials: true }
      );
      setAttendances(attendances.filter((attendance) => attendance._id !== id));
    } catch (error) {
      alert("Failed to delete record");
      console.error("Delete error:", error);
    }
  };

  const formatTime = (timeString) => {
    if (!timeString) return "-";
    const date = new Date(timeString);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString([], { year: "numeric", month: "short", day: "numeric" });
  };

  return (
    <div className="p-6">
      <h2 className="text-sm font-bold mb-4">Attendance Records</h2>

      {/* 📅 Date filter */}
      <div className="mb-4 flex items-center gap-2">
        <input
          type="date"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
          className="border p-1 rounded"
        />
        <button
          onClick={handleFilter}
          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 text-xs"
        >
          Filter
        </button>
        <button
          onClick={() => { setFilterDate(""); handleAttendance(); }}
          className="bg-gray-300 text-black px-3 py-1 rounded hover:bg-gray-400 text-xs"
        >
          Reset
        </button>
      </div>

      <ul className="space-y-4">
        {attendances.length === 0 ? (
          <p className="text-gray-500 text-sm">No attendance records found.</p>
        ) : (
          attendances.map((attendance) => (
            <li
              key={attendance._id}
              className="bg-white p-4 rounded shadow hover:shadow-md transition text-xs tracking-tighter"
            >
              <div className="flex justify-between mb-1">
                <span className="font-semibold">Date:</span>
                <span>{formatDate(attendance.date)}</span>
              </div>
              <div className="flex justify-between mb-1">
                <span className="font-semibold">Status:</span>
                <span>{attendance.status}</span>
              </div>
              <div className="flex justify-between mb-1">
                <span className="font-semibold">Check In:</span>
                <span>{formatTime(attendance.checkIn)}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Check Out:</span>
                <span>{formatTime(attendance.checkOut)}</span>
              </div>

              <div className="flex justify-end mt-2">
                <button
                  onClick={() => handleDelete(attendance._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-xs"
                >
                  Delete
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default Attendance;
