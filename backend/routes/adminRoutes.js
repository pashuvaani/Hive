import express from "express";
import { requireAdminAuth } from "../middleware/adminAuth.js";
import {
  adminLogin,
  adminMe,
  updateAdminPassword,
  getDashboardSummary,
  listRegistrations,
  createAdminRegistration,
  getRegistrationById,
  updateVerificationStatus,
  cancelRegistration,
  restoreRegistration,
  exportRegistrationsExcel,
} from "../controllers/adminController.js";

const router = express.Router();

// Public Admin Auth
router.post("/login", adminLogin);

// Protected Admin APIs
router.use(requireAdminAuth);

router.get("/me", adminMe);
router.put("/settings/password", updateAdminPassword);
router.get("/dashboard", getDashboardSummary);
router.get("/registrations", listRegistrations);
router.post("/registrations", createAdminRegistration);
router.get("/registrations/:id", getRegistrationById);
router.patch("/registrations/:id/verification", updateVerificationStatus);
router.patch("/registrations/:id/cancel", cancelRegistration);
router.patch("/registrations/:id/restore", restoreRegistration);
router.get("/export", exportRegistrationsExcel);

export default router;
