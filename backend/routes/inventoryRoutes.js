import express from "express";
import protectRoute from "../middleware/auth.js";
import { addInventoryItem,updateInventoryItem,deleteInventoryItem,getAllInventory,getInventoryById,getInventoryByCategoryId } from "../controllers/InventoryControllers.js";

const router= express.Router()

router.post("/add",protectRoute,addInventoryItem)
router.put("/update/:id",protectRoute,updateInventoryItem)
router.delete("/delete/:id",protectRoute,deleteInventoryItem)
router.get("/all",protectRoute,getAllInventory)
router.get("/:id",protectRoute,getInventoryById)
router.get("/category/:category",protectRoute,getInventoryByCategoryId)


export default router