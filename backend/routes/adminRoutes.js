
import express from "express";
import {
  adminLogin,
  adminLogout,
  getDashboardStats,
  getRegistrationAnalytics,
  getAllRegistrations,
  getRegistrationById,
  updateVerificationStatus,
  createManualRegistration,
  cancelRegistration,
  cancelRegistrations,
  getCancelledRegistrations,
  restoreRegistration,
  exportRegistrations
} from "../controllers/adminController.js";

import { adminAuth } from "../middleware/adminAuth.js";
import rateLimit from "express-rate-limit";

const router = express.Router();

// Login rate limiter
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Please try again later."
  }
});

// Admin API rate limiter
const adminApiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many admin requests. Please try again shortly."
  }
});

// Admin login
router.post("/login", loginLimiter, adminLogin);

// Admin logout
router.post("/logout", adminLogout);

// Verify admin session
router.get("/verify", adminApiLimiter, adminAuth, (req, res) => {
  res.json({
    success: true,
    message: "Admin authenticated.",
    admin: {
      email: req.admin.email,
      role: req.admin.role
    }
  });
});

// Dashboard statistics
router.get(
  "/dashboard/stats",
  adminApiLimiter,
  adminAuth,
  getDashboardStats
);

// Daily registration trends and verification status counts
router.get(
  "/dashboard/analytics",
  adminApiLimiter,
  adminAuth,
  getRegistrationAnalytics
);

// Get all registrations
router.get(
  "/registrations",
  adminApiLimiter,
  adminAuth,
  getAllRegistrations
);

router.get(
  "/registrations/cancelled",
  adminApiLimiter,
  adminAuth,
  getCancelledRegistrations
);

router.get(
  "/registrations/export",
  adminApiLimiter,
  adminAuth,
  exportRegistrations
);

router.post(
  "/registrations",
  adminApiLimiter,
  adminAuth,
  createManualRegistration
);

router.post(
  "/registrations/cancel",
  adminApiLimiter,
  adminAuth,
  cancelRegistrations
);

router.post(
  "/registrations/:id/cancel",
  adminApiLimiter,
  adminAuth,
  cancelRegistration
);

router.post(
  "/registrations/:id/restore",
  adminApiLimiter,
  adminAuth,
  restoreRegistration
);

// Get one registration's complete details
router.get(
  "/registrations/:id",
  adminApiLimiter,
  adminAuth,
  getRegistrationById
);

// Update verification status
router.patch(
  "/registrations/:id/verification",
  adminApiLimiter,
  adminAuth,
  updateVerificationStatus
);

export default router;
