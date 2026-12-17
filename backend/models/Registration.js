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

    normalizedTeamName: {
      type: String,
      trim: true,
      lowercase: true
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

    teamLeadGender: {
      type: String,
      default: "",
      trim: true
    },

    teamLeadAge: {
      type: String,
      default: "",
      trim: true
    },

    normalizedTeamLeadEmail: {
      type: String,
      trim: true,
      lowercase: true,
      index: { unique: true, sparse: true }
    },

    teamSize: {
      type: String,
      enum: ["4", "5", "6"],
      required: true
    },

    challengeTrack: {
      type: String,
      default: "OPEN",
      trim: true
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
      required: true,
      trim: true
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
    member2Gender: { type: String, default: "", trim: true },
    member2Age: { type: String, default: "", trim: true },
    member2Course: { type: String, required: true, trim: true },
    member2Year: { type: String, required: true, trim: true },

    member3Name: { type: String, required: true, trim: true },
    member3Gender: { type: String, default: "", trim: true },
    member3Age: { type: String, default: "", trim: true },
    member3Course: { type: String, required: true, trim: true },
    member3Year: { type: String, required: true, trim: true },

    member4Name: { type: String, required: true, trim: true },
    member4Gender: { type: String, default: "", trim: true },
    member4Age: { type: String, default: "", trim: true },
    member4Course: { type: String, required: true, trim: true },
    member4Year: { type: String, required: true, trim: true },

    member5Name: { type: String, default: "", trim: true },
    member5Gender: { type: String, default: "", trim: true },
    member5Age: { type: String, default: "", trim: true },
    member5Course: { type: String, default: "", trim: true },
    member5Year: { type: String, default: "", trim: true },

    member6Name: { type: String, default: "", trim: true },
    member6Gender: { type: String, default: "", trim: true },
    member6Age: { type: String, default: "", trim: true },
    member6Course: { type: String, default: "", trim: true },
    member6Year: { type: String, default: "", trim: true },

    // For 5th and 6th members summary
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

    verifiedAt: {
      type: Date,
      default: null
    },

    cancelledAt: {
      type: Date,
      default: null
    },

    cancelReason: {
      type: String,
      default: "",
      trim: true
    },

    slackNotificationAttemptedAt: {
      type: Date,
      default: null
    },

    slackNotificationSentAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

registrationSchema.pre("save", function () {
  if (this.teamName && !this.normalizedTeamName) {
    this.normalizedTeamName = this.teamName.trim().toLowerCase();
  }
  const leadEmail = (this.teamLeadEmail || this.email || "").trim().toLowerCase();
  if (leadEmail && !this.normalizedTeamLeadEmail) {
    this.normalizedTeamLeadEmail = leadEmail;
  }
});

const Registration = mongoose.model(
  "Registration",
  registrationSchema
);

export default Registration;
