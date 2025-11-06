import express from "express";
import Attendance from "../models/attendance.js";
import protectRoute from "../middleware/auth.js";


const router = express.Router();

// POST /api/attendance/checkin
router.post("/checkin",protectRoute, async (req, res) => {
  try {
    const userId = req.user._id; // ✅ secure user identification from token

    // Check if the user has already checked in today
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let attendance = await Attendance.findOne({
      user: userId,
      date: { $gte: today },
    });

    if (attendance) {
      return res.status(400).json({
        success: false,
        message: "You have already checked in today",
      });
    }

    // Create new attendance record
    attendance = new Attendance({
      user: userId,
      status: "present",
      checkIn: new Date(),
    });

    await attendance.save();

    res.json({
      success: true,
      message: "Checked in successfully",
      attendance,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
