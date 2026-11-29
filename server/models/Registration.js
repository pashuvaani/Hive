import mongoose from 'mongoose';

const MemberSchema = new mongoose.Schema({
  memberNumber: {
    type: Number,
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  course: {
    type: String,
    required: true,
    trim: true
  },
  year: {
    type: String,
    required: true,
    trim: true
  },
  role: {
    type: String,
    trim: true,
    default: 'General'
  }
}, { _id: false });

const RegistrationSchema = new mongoose.Schema({
  ticketId: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true,
    index: true
  },
  teamName: {
    type: String,
    required: [true, 'Team name is required'],
    trim: true,
    index: true
  },
  teamLeadName: {
    type: String,
    required: [true, 'Team lead name is required'],
    trim: true
  },
  teamLeadPhone: {
    type: String,
    required: [true, 'Team lead phone number is required'],
    trim: true
  },
  teamLeadEmail: {
    type: String,
    required: [true, 'Team lead email is required'],
    trim: true,
    lowercase: true,
    index: true
  },
  email: {
    type: String,
    trim: true,
    lowercase: true
  },
  teamSize: {
    type: Number,
    required: true,
    enum: [4, 5, 6],
    default: 4
  },
  collegeName: {
    type: String,
    required: [true, 'College / University name is required'],
    trim: true
  },
  cityState: {
    type: String,
    required: [true, 'City and State are required'],
    trim: true
  },
  alternatePhone: {
    type: String,
    trim: true
  },
  collegeType: {
    type: String,
    enum: ['Government', 'Private', 'Deemed University', 'Other'],
    default: 'Government'
  },
  departmentStream: {
    type: String,
    default: 'Veterinary Science'
  },
  referralSource: {
    type: String,
    default: 'GADVASU'
  },
  challengeTrack: {
    type: String,
    default: 'OPEN'
  },
  members: [MemberSchema],
  additionalMembers: {
    type: String,
    trim: true
  },
  detailsCorrect: {
    type: String,
    default: 'Yes'
  },
  agreeParticipate: {
    type: String,
    default: 'Yes'
  },
  declarationAccepted: {
    type: Boolean,
    default: true
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'shortlisted', 'rejected'],
    default: 'pending',
    index: true
  },
  googleFormSync: {
    synced: { type: Boolean, default: false },
    syncedAt: { type: Date },
    statusCode: { type: Number },
    error: { type: String }
  },
  emailNotification: {
    sentToAdmin: { type: Boolean, default: false },
    adminEmail: { type: String, default: 'hivethehackathon@gmail.com' },
    sentToUser: { type: Boolean, default: false },
    userEmail: { type: String },
    sentAt: { type: Date },
    error: { type: String }
  },
  rawPayload: {
    type: mongoose.Schema.Types.Mixed
  }
}, {
  timestamps: true
});

// Auto-fill primary email with teamLeadEmail if not provided
RegistrationSchema.pre('save', function (next) {
  if (!this.email && this.teamLeadEmail) {
    this.email = this.teamLeadEmail;
  }
  next();
});

const Registration = mongoose.model('Registration', RegistrationSchema);
export default Registration;
