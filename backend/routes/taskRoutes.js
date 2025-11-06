import express from "express";
import protectRoute from "../middleware/auth.js";
import { addTask,updateTask,deleteTask,getAllTasks,getTaskById } from "../controllers/taskcontrollers.js";

const router= express.Router()

router.post("/add",protectRoute,addTask)
router.put("/update/:id",protectRoute,updateTask)
router.delete("/delete/:id",protectRoute,deleteTask)
router.get("/tasks",protectRoute,getAllTasks)
router.get("/gettask/:id",protectRoute,getTaskById)

export default router