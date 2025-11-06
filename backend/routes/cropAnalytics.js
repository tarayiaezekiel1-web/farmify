import express from "express";
import protectRoute from "../middleware/auth.js";
import { cropAnalytics } from "../controllers/cropAnalytics.js";

const router= express.Router()

router.get("/crop",protectRoute,cropAnalytics)

export default router