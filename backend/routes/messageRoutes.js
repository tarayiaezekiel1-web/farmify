import express from "express";
import { getMarketData } from "../controllers/marketController.js";

const router = express.Router();

// GET /api/market?commodity=maize
router.get("/", getMarketData);

export default router;
