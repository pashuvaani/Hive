
import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema(
  {
    // Unique registration ticket
    ticketId: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    // Step 1: Team Details
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },

    teamName: {
      type: String,
      required: true,
      trim: true
    },

    teamLeadName: {
      type: String,
      required: true,
      trim: true
    },

    teamLeadPhone: {
      type: String,
      required: true
    },

    teamLeadEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },

    teamSize: {
      type: String,
      enum: ["4", "5", "6"],
      required: true
    },

    // Step 2: College Details
    collegeName: {
      type: String,
      required: true,
      trim: true
    },

    cityState: {
      type: String,
      required: true,
      trim: true
    },

    alternatePhone: {
      type: String,
      required: true
    },

    collegeType: {
      type: String,
      enum: ["Government", "Private", "Deemed University", "Other"],
      required: true
    },

    departmentStream: {
      type: String,
      enum: [
        "Veterinary Science",
        "Engineering",
        "Computer Science / IT",
        "Biotechnology",
        "Life Sciences"
      ],
      required: true
    },

    referralSource: {
      type: String,
      enum: [
        "College",
        "Social Media",
        "Friends",
        "Faculty",
        "PashuVaani",
        "GADVASU"
      ],
      required: true
    },

    // Step 3: Team Members
    member2Name: { type: String, required: true, trim: true },
    member2Course: { type: String, required: true, trim: true },
    member2Year: { type: String, required: true, trim: true },

    member3Name: { type: String, required: true, trim: true },
    member3Course: { type: String, required: true, trim: true },
    member3Year: { type: String, required: true, trim: true },

    member4Name: { type: String, required: true, trim: true },
    member4Course: { type: String, required: true, trim: true },
    member4Year: { type: String, required: true, trim: true },

    member5Name: {
      type: String,
      default: "",
      trim: true,
      required() {
        return this.teamSize === "5" || this.teamSize === "6";
      },
      validate: {
        validator: value => !value || value.length >= 2,
        message: "Member name must contain at least 2 characters."
      },
      maxlength: 50
    },
    member5Course: {
      type: String,
      default: "",
      trim: true,
      required() {
        return this.teamSize === "5" || this.teamSize === "6";
      },
      validate: {
        validator: value => !value || value.length >= 2,
        message: "Member course must contain at least 2 characters."
      },
      maxlength: 60
    },
    member5Year: {
      type: String,
      default: "",
      trim: true,
      required() {
        return this.teamSize === "5" || this.teamSize === "6";
      },
      validate: {
        validator: value => !value || value.length >= 1,
        message: "Member year is required."
      },
      maxlength: 30
    },
    member6Name: {
      type: String,
      default: "",
      trim: true,
      required() {
        return this.teamSize === "6";
      },
      validate: {
        validator: value => !value || value.length >= 2,
        message: "Member name must contain at least 2 characters."
      },
      maxlength: 50
    },
    member6Course: {
      type: String,
      default: "",
      trim: true,
      required() {
        return this.teamSize === "6";
      },
      validate: {
        validator: value => !value || value.length >= 2,
        message: "Member course must contain at least 2 characters."
      },
      maxlength: 60
    },
    member6Year: {
      type: String,
      default: "",
      trim: true,
      required() {
        return this.teamSize === "6";
      },
      validate: {
        validator: value => !value || value.length >= 1,
        message: "Member year is required."
      },
      maxlength: 30
    },

    // Kept for older clients and existing Google Sheets columns.
    additionalMembers: {
      type: String,
      default: ""
    },

    // Step 4: Confirmations
    detailsCorrect: {
      type: String,
      enum: ["Yes", "No"],
      default: "Yes"
    },

    agreeParticipate: {
      type: String,
      enum: ["Yes", "No"],
      default: "Yes"
    },

    declarationAccepted: {
      type: Boolean,
      required: true,
      validate: {
        validator: value => value === true,
        message: "Declaration must be accepted"
      }
    },

    // Registration and verification status
    registrationStatus: {
      type: String,
      default: "submitted",
      enum: ["submitted", "cancelled"]
    },

    verificationStatus: {
      type: String,
      default: "pending",
      enum: ["pending", "verified"]
    },

    createdByAdmin: {
      type: String,
      trim: true
    },

    cancellationHistory: {
      type: [
        new mongoose.Schema(
          {
            action: {
              type: String,
              enum: ["cancelled", "restored"],
              required: true
            },
            reason: {
              type: String,
              trim: true,
              maxlength: 500
            },
            actedAt: {
              type: Date,
              required: true
            },
            adminEmail: {
              type: String,
              trim: true
            }
          },
          { _id: false }
        )
      ],
      default: []
    },

    // A persisted claim prevents duplicate Slack attempts for the same saved registration.
    slackNotificationAttemptedAt: {
      type: Date,
      select: false
    }
  },
  {
    timestamps: true
  }
);

const Registration = mongoose.model(
  "Registration",
  registrationSchema
);

export default Registration;
