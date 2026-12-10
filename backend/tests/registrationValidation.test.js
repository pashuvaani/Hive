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
    teamSize: "4",
    challengeTrack: "OPEN",
    collegeName: "  GADVASU Ludhiana ",
    cityState: " Ludhiana, Punjab ",
    alternatePhone: "8765432109",
    collegeType: "Government",
    departmentStream: "Veterinary Science",
    referralSource: "GADVASU",
    member2Name: "  Riya Verma ",
    member2Course: " B.V.Sc ",
    member2Year: " 2nd Year ",
    member3Name: " Kabir Singh ",
    member3Course: " B.Tech ",
    member3Year: " 3rd Year ",
    member4Name: " Meera Nair ",
    member4Course: " B.Sc ",
    member4Year: " 1st Year ",
    member5Name: "",
    member5Course: "",
    member5Year: "",
    member6Name: "",
    member6Course: "",
    member6Year: "",
    declarationAccepted: true,
    ...overrides,
  };
}

test("Name & Text validation: min lengths, letters+spaces only in personal names, whitespace rejection", () => {
  const valid = validateRegistrationPayload(makeValidPayload());
  assert.equal(valid.valid, true);
  assert.equal(valid.data.teamName, "VetSynapse");
  assert.equal(valid.data.teamLeadName, "Aarav Sharma");
  assert.equal(valid.data.email, "teamlead@example.com");
  assert.equal(valid.data.teamLeadEmail, "lead.user@example.com");

  // Team name < 2 chars or whitespace only
  assert.equal(validateRegistrationPayload(makeValidPayload({ teamName: "A" })).valid, false);
  assert.equal(validateRegistrationPayload(makeValidPayload({ teamName: "   " })).valid, false);

  // Personal name with digits or special chars or < 2 chars
  assert.equal(validateRegistrationPayload(makeValidPayload({ teamLeadName: "Aarav123" })).valid, false);
  assert.equal(validateRegistrationPayload(makeValidPayload({ member2Name: "Riya_Verma" })).valid, false);
  assert.equal(validateRegistrationPayload(makeValidPayload({ member3Name: "K" })).valid, false);
  assert.equal(validateRegistrationPayload(makeValidPayload({ member4Name: "   " })).valid, false);

  // College & course < 2 chars
  assert.equal(validateRegistrationPayload(makeValidPayload({ collegeName: "G" })).valid, false);
  assert.equal(validateRegistrationPayload(makeValidPayload({ member2Course: "B" })).valid, false);
});

test("Indian mobile validation: strictly /^[6-9]\\d{9}$/, rejects letters, spaces, and symbols", () => {
  for (const badPhone of [
    "5876543210",
    "987654321",
    "98765432101",
    "98765 43210",
    "98765-43210",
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
        teamLeadPhone: `${goodStart}876543210`,
        alternatePhone: `${goodStart}123456789`,
      })
    );
    assert.equal(res.valid, true);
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
      member5Course: "B.Tech",
      member5Year: "2nd",
      member6Name: "Neha Gupta",
      member6Course: "B.V.Sc",
      member6Year: "4th",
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

  // Academic year must contain at least one numeric digit on backend and frontend
  const nonNumericYear = validateRegistrationPayload(
    makeValidPayload({ member2Year: "Second" })
  );
  assert.equal(nonNumericYear.valid, false);
  assert.ok(nonNumericYear.errors.member2Year);
});

test("Frontend step validators enforce matching rules and preserve clean payload", () => {
  const form = makeValidPayload({
    teamSize: "5",
    member5Name: "  Nikhil   Joshi ",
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
  assert.ok(validateStep3Data({ ...form, member5Year: "Third" }).member5Year);
  assert.ok(validateStep4Data({ ...form, declarationAccepted: false }).declaration);

  const normalized = buildNormalizedSubmissionPayload(form, "Member 5: Nikhil Joshi (B.Tech, 3)");
  assert.equal(normalized.teamLeadEmail, "lead.user@example.com");
  assert.equal(normalized.member5Name, "Nikhil Joshi");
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
    teamName: "Existing Team",
    normalizedTeamName: "existing team",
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
        teamName: "EXISTING TEAM",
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
  assert.ok(conflictRes.body.conflicts.teamName);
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
        teamName: "Fresh Team",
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

  // 4. Duplicate team name on POST /api/registrations rejected with 409
  const dupTeamRes = makeRes();
  await createRegistration(
    {
      body: makeValidPayload({
        teamName: "existing team",
        email: "new.team@example.com",
        teamLeadEmail: "new.lead@example.com",
        teamLeadPhone: "9123456780",
        alternatePhone: "7777777777",
      }),
    },
    dupTeamRes
  );
  assert.equal(dupTeamRes.statusCode, 409);
  assert.equal(dupTeamRes.body.field, "teamName");
  assert.match(dupTeamRes.body.message, /team name already exists/i);
});
