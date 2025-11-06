import express from "express";
import { updateProfile, getProfile } from "../controllers/usercontrollers.js";
import { protectRoute } from "../middleware/auth.js";
import User from "../models/user.js"; // ✅ make sure this path is correct

const router = express.Router();

// ✅ GET all users (for manager view)
router.get("/", protectRoute, async (req, res) => {
  try {
    const users = await User.find().select("username  ");
    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
});

// ✅ Existing routes
router.put("/update", protectRoute, updateProfile);
router.get("/me", protectRoute, getProfile);

export default router;
