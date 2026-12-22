import assert from "node:assert/strict";
import test from "node:test";
import mongoose from "mongoose";
import nodemailer from "nodemailer";
import Registration from "../models/Registration.js";
import {
  createRegistration,
  checkRegistrationAvailability,
} from "../controllers/registrationController.js";
import {
  normalizeRegistrationPayload,
  validateRegistrationPayload,
} from "../utils/registrationValidation.js";
import {
  validateStep1Data,
  validateStep2Data,
  validateStep3Data,
  validateStep4Data,
  buildNormalizedSubmissionPayload,
} from "../../src/utils/registrationValidation.js";

function makeValidPayload(overrides = {}) {
  return {
    email: "  TeamLead@Example.com  ",
    teamName: "  VetSynapse  ",
    teamLeadName: "  Aarav   Sharma  ",
    teamLeadPhone: "9876543210",
    teamLeadEmail: "  Lead.User@Example.COM ",
    teamLeadGender: "Male",
    teamLeadAge: "22",
    teamSize: "4",
    challengeTrack: "OPEN",
    collegeName: "  GADVASU Ludhiana ",
    cityState: " Ludhiana, Punjab ",
    alternatePhone: "8765432109",
    collegeType: "Government",
    departmentStream: "Veterinary Science",
    customDepartmentStream: "",
    referralSource: "GADVASU",
    member2Name: "  Riya Verma ",
    member2Gender: "Female",
    member2Age: "21",
    member2Course: " B.V.Sc ",
    member2Year: " 2 ",
    member3Name: " Kabir Singh ",
    member3Gender: "Male",
    member3Age: "22",
    member3Course: " B.Tech ",
    member3Year: " 3 ",
    member4Name: " Meera Nair ",
    member4Gender: "Female",
    member4Age: "20",
    member4Course: " B.Sc ",
    member4Year: " 1 ",
    member5Name: "",
    member5Gender: "",
    member5Age: "",
    member5Course: "",
    member5Year: "",
    member6Name: "",
    member6Gender: "",
    member6Age: "",
    member6Course: "",
    member6Year: "",
    declarationAccepted: true,
    ...overrides,
  };
}

test("Name & Text validation: min 4 chars, letters+spaces only in personal names, whitespace rejection", () => {
  const valid = validateRegistrationPayload(makeValidPayload());
  assert.equal(valid.valid, true);
  assert.equal(valid.data.teamName, "VetSynapse");
  assert.equal(valid.data.teamLeadName, "Aarav Sharma");
  assert.equal(valid.data.email, "teamlead@example.com");
  assert.equal(valid.data.teamLeadEmail, "lead.user@example.com");

  // Team name < 4 chars or whitespace only
  assert.equal(validateRegistrationPayload(makeValidPayload({ teamName: "ABC" })).valid, false);
  assert.equal(validateRegistrationPayload(makeValidPayload({ teamName: "   " })).valid, false);

  // Personal name with digits, special chars, or < 4 chars
  assert.equal(validateRegistrationPayload(makeValidPayload({ teamLeadName: "Aarav123" })).valid, false);
  assert.equal(validateRegistrationPayload(makeValidPayload({ teamLeadName: "Ali" })).valid, false);
  assert.equal(validateRegistrationPayload(makeValidPayload({ member2Name: "Riya_Verma" })).valid, false);
  assert.equal(validateRegistrationPayload(makeValidPayload({ member3Name: "Raj" })).valid, false);
  assert.equal(validateRegistrationPayload(makeValidPayload({ member4Name: "   " })).valid, false);

  // 4-letter names are accepted
  assert.equal(validateRegistrationPayload(makeValidPayload({ member3Name: "Amit" })).valid, true);

  // College & course < 2 chars
  assert.equal(validateRegistrationPayload(makeValidPayload({ collegeName: "G" })).valid, false);
  assert.equal(validateRegistrationPayload(makeValidPayload({ member2Course: "B" })).valid, false);
});

test("Numeric year, gender, age, and custom 'Other' stream validation", () => {
  // Non-numeric year rejected
  const badYear = validateRegistrationPayload(makeValidPayload({ member2Year: "2nd Year" }));
  assert.equal(badYear.valid, false);
  assert.ok(badYear.errors.member2Year);

  // Numeric 1-6 or 4-digit year accepted
  assert.equal(validateRegistrationPayload(makeValidPayload({ member2Year: "5" })).valid, true);
  assert.equal(validateRegistrationPayload(makeValidPayload({ member2Year: "2027" })).valid, true);

  // Gender validation
  const badGender = validateRegistrationPayload(makeValidPayload({ teamLeadGender: "Unknown" }));
  assert.equal(badGender.valid, false);
  assert.ok(badGender.errors.teamLeadGender);

  // Age validation (numeric, 15-80)
  assert.equal(validateRegistrationPayload(makeValidPayload({ teamLeadAge: "12" })).valid, false);
  assert.equal(validateRegistrationPayload(makeValidPayload({ member3Age: "abc" })).valid, false);
  assert.equal(validateRegistrationPayload(makeValidPayload({ member3Age: "85" })).valid, false);

  // Custom stream when "Other" is selected
  const emptyOther = validateRegistrationPayload(
    makeValidPayload({ departmentStream: "Other", customDepartmentStream: "" })
  );
  assert.equal(emptyOther.valid, false);
  assert.ok(emptyOther.errors.departmentStream);

  const validOther = validateRegistrationPayload(
    makeValidPayload({ departmentStream: "Other", customDepartmentStream: "  Microbiology & Robotics  " })
  );
  assert.equal(validOther.valid, true);
  assert.equal(validOther.data.departmentStream, "Microbiology & Robotics");

  // Custom course when "Other" is selected
  const emptyOtherCourse = validateRegistrationPayload(
    makeValidPayload({ member2Course: "Other", member2CustomCourse: "" })
  );
  assert.equal(emptyOtherCourse.valid, false);
  assert.ok(emptyOtherCourse.errors.member2Course);

  const validOtherCourse = validateRegistrationPayload(
    makeValidPayload({ member2Course: "Other", member2CustomCourse: " B.Tech Biotechnology " })
  );
  assert.equal(validOtherCourse.valid, true);
  assert.equal(validOtherCourse.data.member2Course, "B.Tech Biotechnology");

  // Indian state & city validation
  assert.equal(
    validateRegistrationPayload(makeValidPayload({ cityState: "jiji" })).valid,
    false
  );
  assert.equal(
    validateRegistrationPayload(makeValidPayload({ cityState: "Los Angeles, California" })).valid,
    false
  );
  const splitIndianLoc = validateRegistrationPayload(
    makeValidPayload({ state: "punjab", city: "Other", customCity: "Mullanpur" })
  );
  assert.equal(splitIndianLoc.valid, true);
  assert.equal(splitIndianLoc.data.cityState, "Mullanpur, Punjab");
});

test("Indian mobile validation: strictly 10 digits or XXXXX-XXXXX hyphen after 5 digits, rejects letters, spaces, and malformed symbols", () => {
  for (const badPhone of [
    "5876543210",
    "987654321",
    "98765432101",
    "98765 43210",
    "9876-543210",
    "98765--43210",
    "98765abc10",
    "+919876543210",
    " 9876543210",
  ]) {
    const leadRes = validateRegistrationPayload(makeValidPayload({ teamLeadPhone: badPhone }));
    assert.equal(leadRes.valid, false, `Should reject lead phone: ${badPhone}`);
    assert.ok(leadRes.errors.teamLeadPhone);

    const altRes = validateRegistrationPayload(makeValidPayload({ alternatePhone: badPhone }));
    assert.equal(altRes.valid, false, `Should reject alternate phone: ${badPhone}`);
    assert.ok(altRes.errors.alternatePhone);
  }

  for (const goodStart of ["6", "7", "8", "9"]) {
    const res = validateRegistrationPayload(
      makeValidPayload({
        teamLeadPhone: `${goodStart}8765-43210`,
        alternatePhone: `${goodStart}123456789`,
      })
    );
    assert.equal(res.valid, true);
    assert.equal(res.data.teamLeadPhone, `${goodStart}876543210`);
  }
});

test("Email validation: trims, lowercases, and rejects invalid formats", () => {
  const normalized = normalizeRegistrationPayload(
    makeValidPayload({
      email: "  UPPER@Domain.COM ",
      teamLeadEmail: "  Lead.Person@Univ.EDU  ",
    })
  );
  assert.equal(normalized.email, "upper@domain.com");
  assert.equal(normalized.teamLeadEmail, "lead.person@univ.edu");
  assert.equal(normalized.normalizedTeamLeadEmail, "lead.person@univ.edu");

  for (const badEmail of ["plainaddress", "a@b", "user@.com", "user@domain", "   "]) {
    const res = validateRegistrationPayload(makeValidPayload({ teamLeadEmail: badEmail }));
    assert.equal(res.valid, false, `Should reject email: ${badEmail}`);
    assert.ok(res.errors.teamLeadEmail);
  }
});

test("Team member validation: teamSize 4-6, member 5/6 fields, and no duplicate person within team", () => {
  // Invalid team sizes
  assert.equal(validateRegistrationPayload(makeValidPayload({ teamSize: "3" })).valid, false);
  assert.equal(validateRegistrationPayload(makeValidPayload({ teamSize: "7" })).valid, false);

  // Size 5 requires member 5
  const missing5 = validateRegistrationPayload(makeValidPayload({ teamSize: "5" }));
  assert.equal(missing5.valid, false);
  assert.ok(missing5.errors.member5Name);
  assert.ok(missing5.errors.member5Course);
  assert.ok(missing5.errors.member5Year);

  // Size 6 requires member 5 and 6
  const valid6 = validateRegistrationPayload(
    makeValidPayload({
      teamSize: "6",
      member5Name: "Dev Patel",
      member5Gender: "Male",
      member5Age: "21",
      member5Course: "B.Tech",
      member5Year: "2",
      member6Name: "Neha Gupta",
      member6Gender: "Female",
      member6Age: "22",
      member6Course: "B.V.Sc",
      member6Year: "4",
    })
  );
  assert.equal(valid6.valid, true);
  assert.ok(valid6.data.additionalMembers.includes("Member 5: Dev Patel"));
  assert.ok(valid6.data.additionalMembers.includes("Member 6: Neha Gupta"));

  // Duplicate person across Team Lead and Member
  const dupLead = validateRegistrationPayload(
    makeValidPayload({
      teamLeadName: "Aarav Sharma",
      member3Name: "  aarav   SHARMA ",
    })
  );
  assert.equal(dupLead.valid, false);
  assert.ok(dupLead.errors.member3Name.includes("Team Leader"));

  // Duplicate person across two team members
  const dupMembers = validateRegistrationPayload(
    makeValidPayload({
      member2Name: "Riya Verma",
      member4Name: "riya verma",
    })
  );
  assert.equal(dupMembers.valid, false);
  assert.ok(dupMembers.errors.member4Name.includes("Member 2"));
});

test("Frontend step validators enforce matching rules and preserve clean payload", () => {
  const form = makeValidPayload({
    teamSize: "5",
    member5Name: "  Nikhil   Joshi ",
    member5Gender: "Male",
    member5Age: "21",
    member5Course: " B.Tech ",
    member5Year: " 3 ",
  });

  assert.deepEqual(validateStep1Data(form), {});
  assert.deepEqual(validateStep2Data(form), {});
  assert.deepEqual(validateStep3Data(form), {});
  assert.deepEqual(validateStep4Data(form), {});

  assert.ok(validateStep1Data({ ...form, teamLeadPhone: "98765 43210" }).teamLeadPhone);
  assert.ok(validateStep2Data({ ...form, alternatePhone: "5123456789" }).alternatePhone);
  assert.ok(validateStep3Data({ ...form, member5Name: "Aarav Sharma" }).member5Name);
  assert.ok(validateStep4Data({ ...form, declarationAccepted: false }).declaration);

  const normalized = buildNormalizedSubmissionPayload(
    {
      ...form,
      state: "Punjab",
      city: "Ludhiana",
      member2Course: "Other",
      member2CustomCourse: "B.V.Sc Honors",
    },
    "Member 5: Nikhil Joshi (B.Tech, 3)"
  );
  assert.equal(normalized.teamLeadEmail, "lead.user@example.com");
  assert.equal(normalized.member5Name, "Nikhil Joshi");
  assert.equal(normalized.cityState, "Ludhiana, Punjab");
  assert.equal(normalized.member2Course, "B.V.Sc Honors");
  assert.ok(validateStep2Data({ ...form, state: "InvalidState", city: "Test" }).state);
  assert.ok(
    validateStep3Data({ ...form, member2Course: "Other", member2CustomCourse: "" })
      .member2CustomCourse
  );
});

test("Backend controller rejects invalid payloads (400) and handles duplicate email & MongoDB 11000 (409)", async (t) => {
  const originalReadyState = mongoose.connection.readyState;
  const originalFetch = globalThis.fetch;

  t.after(() => {
    mongoose.connection.readyState = originalReadyState;
    mongoose.connection.emit("disconnected");
    globalThis.fetch = originalFetch;
  });

  const makeRes = () => ({
    statusCode: 200,
    body: undefined,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  });

  // 1. Invalid payload rejected with 400 before DB write
  let createCalled = false;
  t.mock.method(Registration, "create", async () => {
    createCalled = true;
    return {};
  });
  const badRes = makeRes();
  await createRegistration(
    { body: makeValidPayload({ teamLeadPhone: "12345" }) },
    badRes
  );
  assert.equal(badRes.statusCode, 400);
  assert.equal(createCalled, false);
  assert.ok(badRes.body.errors.teamLeadPhone);

  // 2. MongoDB E11000 duplicate key error returns 409 clearly
  mongoose.connection.readyState = 1;
  mongoose.connection.emit("connected");
  t.mock.method(Registration, "findOne", async () => null);
  t.mock.method(Registration, "create", async () => {
    const err = new Error("E11000 duplicate key error collection: hive.registrations index: normalizedTeamLeadEmail_1");
    err.code = 11000;
    err.keyPattern = { normalizedTeamLeadEmail: 1 };
    throw err;
  });
  t.mock.method(console, "error", () => {});
  t.mock.method(nodemailer, "createTransport", () => ({
    sendMail: async () => ({ accepted: [] }),
  }));
  globalThis.fetch = async () => ({ ok: true, json: async () => ({ success: true }) });

  const dupKeyRes = makeRes();
  await createRegistration({ body: makeValidPayload() }, dupKeyRes);
  assert.equal(dupKeyRes.statusCode, 409);
  assert.match(dupKeyRes.body.message, /already registered/i);
});

test("Availability endpoint & duplicate phone rejection detect existing email and phone numbers", async (t) => {
  const originalReadyState = mongoose.connection.readyState;
  t.after(() => {
    mongoose.connection.readyState = originalReadyState;
    mongoose.connection.emit("disconnected");
  });

  const makeRes = () => ({
    statusCode: 200,
    body: undefined,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  });

  const existingRecord = {
    email: "existing@example.com",
    teamLeadEmail: "existing.lead@example.com",
    normalizedTeamLeadEmail: "existing.lead@example.com",
    teamLeadPhone: "9876543210",
    alternatePhone: "8765432109",
  };

  mongoose.connection.readyState = 1;
  mongoose.connection.emit("connected");

  t.mock.method(Registration, "find", () => ({
    select: () => ({
      lean: async () => [existingRecord],
    }),
  }));

  // 1. Existing email & phone reported immediately
  const conflictRes = makeRes();
  await checkRegistrationAvailability(
    {
      query: {
        email: " EXISTING@example.com ",
        teamLeadEmail: "existing.lead@example.com",
        teamLeadPhone: "9876543210",
        alternatePhone: "8765432109",
      },
    },
    conflictRes
  );
  assert.equal(conflictRes.statusCode, 200);
  assert.equal(conflictRes.body.available, false);
  assert.ok(conflictRes.body.conflicts.email);
  assert.ok(conflictRes.body.conflicts.teamLeadEmail);
  assert.ok(conflictRes.body.conflicts.teamLeadPhone);
  assert.ok(conflictRes.body.conflicts.alternatePhone);

  // 2. Unused email & phone reported available
  t.mock.method(Registration, "find", () => ({
    select: () => ({
      lean: async () => [],
    }),
  }));
  const freeRes = makeRes();
  await checkRegistrationAvailability(
    {
      query: {
        email: "fresh@example.com",
        teamLeadEmail: "fresh.lead@example.com",
        teamLeadPhone: "9123456780",
      },
    },
    freeRes
  );
  assert.equal(freeRes.statusCode, 200);
  assert.equal(freeRes.body.available, true);
  assert.deepEqual(freeRes.body.conflicts, {});

  // 3. Duplicate phone on POST /api/registrations rejected with 409
  t.mock.method(Registration, "findOne", async () => existingRecord);
  const dupPhoneRes = makeRes();
  await createRegistration(
    {
      body: makeValidPayload({
        email: "new.team@example.com",
        teamLeadEmail: "new.lead@example.com",
        teamLeadPhone: "9876543210",
        alternatePhone: "7777777777",
      }),
    },
    dupPhoneRes
  );
  assert.equal(dupPhoneRes.statusCode, 409);
  assert.equal(dupPhoneRes.body.field, "teamLeadPhone");
  assert.match(dupPhoneRes.body.message, /mobile number is already registered/i);
});
