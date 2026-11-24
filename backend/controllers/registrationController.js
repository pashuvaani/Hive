
import Registration from "../models/Registration.js";
import { randomBytes } from "node:crypto";

export const createRegistration = async (req, res) => {
  try {
    // Check duplicate team leader email
    const existingRegistration = await Registration.findOne({
      teamLeadEmail: req.body.teamLeadEmail?.toLowerCase()
    });

    if (existingRegistration) {
      return res.status(409).json({
        success: false,
        message: "This email is already registered."
      });
    }

    // Generate unique ticket ID
    const ticketId =
      `HIVE-2027-${randomBytes(4).toString("hex").toUpperCase()}`;

    // Save registration
    const registration = await Registration.create({
      ...req.body,
      ticketId,
      registrationStatus: "submitted",
      verificationStatus: "pending"
    });

    return res.status(201).json({
      success: true,
      message: "Registration submitted successfully!",
      ticketId: registration.ticketId
    });

  } catch (error) {
    console.error("Registration Error:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Please check all required registration fields."
      });
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Duplicate registration detected."
      });
    }

    return res.status(500).json({
      success: false,
      message: "Registration failed. Please try again."
    });
  }
};
