import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import loginImg from "/src/assets/login.webp"; // ✅ absolute import works anywhere in src

function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      setMessage("⚠️ Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        { username, password },
        { withCredentials: true }
      );

      setMessage("✅ Signup successful! Redirecting...");
      setTimeout(() => navigate("/"), 1500);
    } catch (error) {
      console.error("Server error:", error);
      setMessage("❌ Failed to login. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      {/* Left: Form */}
      <div className="flex flex-col justify-center items-center w-full md:w-1/2 p-8">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-gray-200"
        >
          <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
            login
          </h2>

          {message && (
            <p
              className={`mb-4 text-center ${
                message.includes("✅")
                  ? "text-green-600"
                  : message.includes("⚠️")
                  ? "text-yellow-600"
                  : "text-red-600"
              }`}
            >
              {message}
            </p>
          )}

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-black focus:outline-none"
              placeholder="Enter username"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-black focus:outline-none"
              placeholder="Enter password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold text-white transition ${
              loading
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-black hover:bg-gray-800"
            }`}
          >
            {loading ? "Login..." : "Login"}
          </button>
        </form>
      </div>

      {/* Right: Image */}
      <div className="hidden md:flex w-1/2 justify-center items-center p-8 bg-gray-50">
        <img
          src={loginImg}
          alt="Signup Illustration"
          className="w-full max-w-md rounded-xl shadow-md"
        />
      </div>
    </div>
  );
}

export default Signup;
