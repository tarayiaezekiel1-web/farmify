import express from "express";
import * as tf from "@tensorflow/tfjs";
import * as mobilenet from "@tensorflow-models/mobilenet";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createCanvas, loadImage } from "canvas"; // 👈 added for image loading in Node

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load model once globally
let model;
(async () => {
  model = await mobilenet.load();
  console.log("✅ MobileNet model loaded");
})();

router.post("/detect", async (req, res) => {
  try {
    const { filename } = req.body;
    const imagePath = path.join(__dirname, "../uploads", filename);

    // Load and prepare image using canvas
    const img = await loadImage(imagePath);
    const canvas = createCanvas(img.width, img.height);
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0);

    // Convert image to tensor
    const input = tf.browser.fromPixels(canvas);

    // Get predictions
    const predictions = await model.classify(input);

    res.json({
      success: true,
      predictions,
    });
  } catch (error) {
    console.error("❌ Detection error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
