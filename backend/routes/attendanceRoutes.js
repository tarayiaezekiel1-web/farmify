import express from "express"
import protectRoute from "../middleware/auth.js"
import { checkIn,checkOut, viewAttendance,userAtendance,dateAttendance,updateAttendance,markAttendance,deleteAttendance } from "../controllers/attendancecontrollers.js"

const router = express.Router()

router.post("/checkin",protectRoute,checkIn)
router.post("/checkout",protectRoute,checkOut)
router.get("/viewattendance",protectRoute,viewAttendance)
router.get("/getWorker/:workerId",protectRoute,userAtendance)
router.get("/date/:date",protectRoute,dateAttendance)
router.post("/mark",protectRoute,markAttendance)
router.delete("/:attendanceId",protectRoute,deleteAttendance)
router.put("/update", protectRoute, updateAttendance);


export default router