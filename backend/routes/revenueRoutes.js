import express from "express";
import protectRoute from "../middleware/auth.js";

import { addSales,getAllSales,getSaleById,updateSale,deleteSale } from "../controllers/revenuecontrollers.js";

const router = express.Router()

router.post("/add",protectRoute,addSales)
router.get("/",protectRoute,getAllSales)
router.get("/:id",protectRoute,getSaleById)
router.put("/:id",protectRoute,updateSale)
router.delete("/:id",protectRoute,deleteSale)


export default router