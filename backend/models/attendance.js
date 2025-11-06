import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    date: {
      type: Date,
      required: true,
      default: () => {
        const today = new Date();
        today.setHours(0, 0, 0, 0); // store only the day (no hours)
        return today;
      },
    },
    status: {
      type: String,
      enum: ["present", "absent", "late"],
      default: "present",
    },
    checkIn: {
      type: Date,
    },
    checkOut: {
      type: Date,
    },
  },
  { timestamps: true }
);

// 🧩 Prevent duplicate attendance for same user on same date
attendanceSchema.index({ user: 1, date: 1 }, { unique: true });

const Attendance = mongoose.model("Attendance", attendanceSchema);

export default Attendance;
