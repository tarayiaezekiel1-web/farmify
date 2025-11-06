import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";

// Import Routes
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import cropRoutes from "./routes/cropRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import blockRoutes from "./routes/blockRoutes.js";
import attendanceRoutes from "./routes/attendanceRoutes.js";
import expenseRoutes from "./routes/expensesRoute.js";
import revenueRoutes from "./routes/revenueRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import cropAnalytics from "./routes/cropAnalytics.js";
import inventoryRoutes from "./routes/inventoryRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js"
import attendanceRoute from "./routes/attendanceRoute.js";
import marketRoutes from "./routes/marketRoutes.js";

import pestDetectRoutes from "./routes/pestDetectRoutes.js"; // ✅ pest detection route

// DB connection
import { connectDB } from "./config/db.js";

dotenv.config();
const app = express();

// Middleware
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));3
app.use(cookieParser());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/crops", cropRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/blocks", blockRoutes);
app.use("/api/attendance", attendanceRoutes);

app.use("/api/expenses", expenseRoutes);
app.use("/api/revenues", revenueRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/cropanalytics", cropAnalytics);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/upload",uploadRoutes)

app.use("/api/market",marketRoutes)
app.use("/api/attendances",attendanceRoute)
app.use("/api/pest", pestDetectRoutes); // ✅ pest detection API endpoint

// Start server
app.listen(5000, () => {
    connectDB();
    console.log("Server running on port 5000");
});
