import express from "express";
import protectRoute from "../middleware/auth.js";

import { addBlock,getAllBlocks,deleteBlock,updateBlock } from "../controllers/blockControllers.js";


const router = express.Router()

router.post("/addblock",protectRoute,addBlock)
router.get("/getAllBlocks",protectRoute,getAllBlocks)
router.delete("/deleteBlock/:blockId",protectRoute,deleteBlock)
router.put("/updateBlock/:blockId",protectRoute,updateBlock)



export default router