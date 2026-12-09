import express from "express";
import {
  createRegistration,
  checkRegistrationAvailability,
} from "../controllers/registrationController.js";

const router = express.Router();

router.get("/check-availability", checkRegistrationAvailability);
router.post("/", createRegistration);

export default router;