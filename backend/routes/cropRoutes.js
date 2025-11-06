import express from "express";
import protectRoute from "../middleware/auth.js";
import { getCrops,postcrops,getOnecrop,deletCrop } from "../controllers/cropscontrollers.js";

const router= express.Router()

router.get("/getcrops",protectRoute,getCrops)
router.post("/postcrop",protectRoute,postcrops)
router.get("/getcrops/:id",protectRoute,getOnecrop)
router.delete("/deletecrop/:id",protectRoute,deletCrop)
//router.put("/updatecrop/:id",protectRoute,updateCrops)


export default router