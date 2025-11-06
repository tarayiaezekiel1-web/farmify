const latestUpdates = [
  { text: "New task assigned to John", time: "2 hours ago" },
  { text: "Revenue for October updated", time: "5 hours ago" },
  { text: "Attendance marked for 19 Oct", time: "1 day ago" },
];

export default function Updates() {
  return (
    <div className="p-6 bg-white rounded-2xl shadow-xl w-full max-w-md">
      <h2 className="text-sm font-semibold mb-4">Latest Updates</h2>
      <ul className="space-y-3">
        {latestUpdates.map((update, idx) => (
          <li
            key={idx}
            className="flex justify-between items-center text-xs p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
          >
            <span className="text-gray-700">{update.text}</span>
            <span className="text-xs text-gray-400">{update.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

