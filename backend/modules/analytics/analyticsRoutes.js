import express from "express";
import { analyzeInventory } from "./analyticsController.js";

const router = express.Router();
router.post("/analyze", analyzeInventory);

export default router;
