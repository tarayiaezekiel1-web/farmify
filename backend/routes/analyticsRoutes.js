import express from "express"

import protectRoute from "../middleware/auth.js"
import { getOverview } from "../controllers/analyticscontrollers.js"

const router= express.Router()

router.get("/overview",protectRoute,getOverview)


export default router