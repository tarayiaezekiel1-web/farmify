import React, { useState } from "react";
import axios from "axios";

function PestDetection() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select an image!");

    setLoading(true);
    setResult(null);

    try {
      // Step 1: Upload image to backend
      const formData = new FormData();
      formData.append("image", file);

      const uploadRes = await axios.post(
        "http://localhost:5000/api/upload", // your upload route
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      const { file: filename } = uploadRes.data;

      // Step 2: Send filename for AI detection
      const detectRes = await axios.post(
        "http://localhost:5000/api/pest/detect",
        { filename }
      );

      setResult(detectRes.data.predictions);
    } catch (error) {
      console.error(error);
      alert("Detection failed, please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-green-50 p-6">
      <h1 className="text-3xl font-bold mb-6 text-green-700">
        🌾 Pest & Disease Detection
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg p-6 rounded-2xl w-full max-w-md"
      >
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="mb-4 w-full border border-gray-300 p-2 rounded-lg"
        />

        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="mb-4 w-full h-64 object-cover rounded-xl shadow-md"
          />
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 text-white font-semibold py-2 rounded-lg hover:bg-green-700 transition"
        >
          {loading ? "Analyzing..." : "Detect Pest/Disease"}
        </button>
      </form>

      {result && (
        <div className="mt-6 bg-white p-6 rounded-2xl shadow-lg w-full max-w-md">
          <h2 className="text-xl font-bold text-green-700 mb-3">
            Detection Results:
          </h2>
          {result.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center border-b py-2"
            >
              <span className="font-medium capitalize">{item.className}</span>
              <span className="text-gray-600">
                {(item.probability * 100).toFixed(2)}%
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PestDetection;
