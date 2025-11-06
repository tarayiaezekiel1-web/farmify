import React, { useRef, useEffect, useState } from "react";
import * as faceapi from "face-api.js";
import Webcam from "react-webcam";
import axios from "axios";

export default function FaceRecognitionCheckin() {
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const [status, setStatus] = useState("Initializing...");

  // Load models and labeled images
  useEffect(() => {
    const loadModelsAndFaces = async () => {
      const MODEL_URL = "/models"; // models folder in public

      setStatus("Loading models...");
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
        faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
        faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
      ]);

      setStatus("Loading known faces...");
      const labeledDescriptors = await loadLabeledImages();
      setStatus("✅ Models and faces loaded. You can now check in.");

      // Start detection loop
      startFaceDetection(labeledDescriptors);
    };

    loadModelsAndFaces();
  }, []);

  // Load labeled images from /public/labeled_faces
  const loadLabeledImages = async () => {
    const labels = ["Worker1", "Worker2"]; // replace with actual worker names
    return Promise.all(
      labels.map(async (label) => {
        const descriptions = [];
        for (let i = 1; i <= 1; i++) {
          const img = await faceapi.fetchImage(`/labeled_faces/${label}/${i}.jpg`);
          const detections = await faceapi
            .detectSingleFace(img)
            .withFaceLandmarks()
            .withFaceDescriptor();
          if (detections) descriptions.push(detections.descriptor);
        }
        return new faceapi.LabeledFaceDescriptors(label, descriptions);
      })
    );
  };

  const startFaceDetection = (labeledDescriptors) => {
    const video = webcamRef.current.video;
    const canvas = canvasRef.current;
    const displaySize = { width: video.width, height: video.height };
    faceapi.matchDimensions(canvas, displaySize);

    const faceMatcher = new faceapi.FaceMatcher(labeledDescriptors, 0.6);

    const interval = setInterval(async () => {
      const detections = await faceapi
        .detectAllFaces(video, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceDescriptors();

      const resized = faceapi.resizeResults(detections, displaySize);
      canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);

      resized.forEach((detection) => {
        const bestMatch = faceMatcher.findBestMatch(detection.descriptor);
        const box = detection.detection.box;
        const drawBox = new faceapi.draw.DrawBox(box, { label: bestMatch.toString() });
        drawBox.draw(canvas);

        if (bestMatch.label !== "unknown") {
          // send check-in to backend
          axios.post("http://localhost:5000/api/attendance/checkin", {
            workerName: bestMatch.label,
          });
        }
      });
    }, 500);

    // cleanup on unmount
    return () => clearInterval(interval);
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 mt-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">👁️ Face Recognition Check-In</h2>
      <p className="text-sm text-gray-500 mb-3">{status}</p>

      <div className="relative flex justify-center items-center">
        <Webcam
          ref={webcamRef}
          audio={false}
          width={480}
          height={360}
          className="rounded-xl border"
        />
        <canvas
          ref={canvasRef}
          width={480}
          height={360}
          className="absolute top-0 left-1/2 -translate-x-1/2"
        />
      </div>
    </div>
  );
}
