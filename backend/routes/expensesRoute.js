import express from "express";
import protectRoute from "../middleware/auth.js";

import { addExpense,getAllExpenses,getExpenseById,updateExpense,deleteExpense } from "../controllers/expensecontrollers.js";

const router= express.Router()

router.post("/add",protectRoute,addExpense)
router.get("/all",protectRoute,getAllExpenses)
router.get("/:id",protectRoute,getExpenseById)
router.put("/:id",protectRoute,updateExpense)
router.delete("/:id",protectRoute,deleteExpense)
//router.get("/block/:blockId",protectRoute,getExpensesByBlock)


export default router