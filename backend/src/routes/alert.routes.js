import express from "express";
import { getAlerts } from "../controller/alert.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/alerts", authMiddleware, getAlerts);

export default router;