import express from "express";
import { addHealthData, getPatientData } from "../controller/health.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";

const router = express.Router();

router.post(
  "/health",
  authMiddleware,
  authorizeRoles("care_manager"),
  addHealthData
);

router.get(
  "/patient/:id",
  authMiddleware,
  getPatientData
);

export default router;