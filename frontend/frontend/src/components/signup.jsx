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
        "http://localhost:5000/api/auth/signup",
        { username, password },
        { withCredentials: true }
      );

      setMessage("✅ Signup successful! Redirecting...");
      setTimeout(() => navigate("/login"), 1500);
    } catch (error) {
      console.error("Server error:", error);
      setMessage("❌ Failed to sign up. Try again.");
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
            Create Account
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
            {loading ? "Signing up..." : "Sign Up"}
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


/*
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import register from "../assets/register.webp"

const Register = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name,setName]= useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Email:", email)
    console.log("Password:", password)
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-8 md:p-12">

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white p-8 rounded-lg border shadow-sm"
        >
          <div className="flex justify-center mb-6">
            <h3 className="text-2xl font-bold text-gray-800">Rabbit 🐰</h3>
          </div>

          <h3 className="text-center tracking-tighter mb-2 text-lg font-semibold">
            Hey there! 👋
          </h3>
          <p className="text-center text-black font-semibold mb-6 text-xs tracking-tighter">
            Enter your email and password to login
          </p>
            <div className="mb-4">
            <label className="block text-xs font-semibold mb-2 text-black">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-black/20"
              placeholder="Enter your name"
            />
          </div>

          
          <div className="mb-4">
            <label className="block text-xs font-semibold mb-2 text-black">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-black/20"
              placeholder="Enter your email address"
            />
          </div>

          
          <div className="mb-6">
            <label className="block text-xs font-semibold mb-2 text-black">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-black/20"
              placeholder="Enter your password"
            />
          </div>

          
          <button
            type="submit"
            className="w-full bg-black text-white text-sm font-bold py-2 rounded hover:bg-gray-800 transition"
          >
            SignUp
          </button>
          <p className='mt-6 text-center text-xs'>
            already have an account? {" "}
            <Link to="/register" className='text-blue-300'>login</Link>
          </p>
          
        </form>
      </div>
      <div className='hidden md:block w-1/2 bg-gray-800'>
        <div className='h-full flex flex-col justify-center items-center'>
          <img src={register} alt="login" className='h-[750px] w-full object-cover'/>
        </div>
      </div>
    </div>
  )
}

export default Register
*/