import assert from "node:assert/strict";
import test from "node:test";
import mongoose from "mongoose";
import Registration from "../models/Registration.js";
import {
  createRegistration,
  syncRegistrationToGoogleSheets
} from "../controllers/registrationController.js";
import { validateAndNormalizeRegistration } from "../utils/registrationValidation.js";
import {
  formatAdditionalMembers,
  validateStep3Fields
} from "../../src/utils/registrationValidation.js";

function createPayload(teamSize) {
  return {
    email: "leader@example.com",
    teamName: "Hive Pioneers",
    teamLeadName: "Aarav Sharma",
    teamLeadPhone: "9876543210",
    teamLeadEmail: "leader@example.com",
    teamSize: String(teamSize),
    challengeTrack: "OPEN",
    collegeName: "Punjab Agricultural University",
    cityState: "Ludhiana, Punjab",
    alternatePhone: "9876543211",
    collegeType: "Government",
    departmentStream: "Engineering",
    referralSource: "Social Media",
    member2Name: "Riya Kaur",
    member2Course: "B.Tech",
    member2Year: "2nd Year",
    member3Name: "Kabir Singh",
    member3Course: "B.Sc",
    member3Year: "3rd Year",
    member4Name: "Meera Gill",
    member4Course: "B.V.Sc",
    member4Year: "4th Year",
    member5Name: teamSize >= 5 ? "Aman Gill" : "",
    member5Course: teamSize >= 5 ? "B.Sc" : "",
    member5Year: teamSize >= 5 ? "1st Year" : "",
    member6Name: teamSize >= 6 ? "Simran Kaur" : "",
    member6Course: teamSize >= 6 ? "M.Tech" : "",
    member6Year: teamSize >= 6 ? "2nd Year" : "",
    additionalMembers: "",
    detailsCorrect: "Yes",
    agreeParticipate: "Yes",
    declarationAccepted: true
  };
}

test("public registration flow saves member fields for team sizes 4, 5, and 6", async t => {
  const originalReadyState = mongoose.connection.readyState;
  const originalConsoleError = console.error;
  const originalMethods = {
    findOne: Registration.findOne,
    create: Registration.create,
    updateOne: Registration.updateOne
  };
  const environment = {};
  const savedRegistrations = [];
  mongoose.connection.readyState = 1;
  Registration.findOne = () => ({ lean: async () => null });
  Registration.create = async data => {
    const registration = new Registration({
      ...data,
      ticketId: `HIVE-2027-FLOW${savedRegistrations.length}`,
      registrationStatus: "submitted",
      verificationStatus: "pending"
    });
    await registration.validate();
    savedRegistrations.push(registration);
    return registration;
  };
  Registration.updateOne = async () => ({ modifiedCount: 1 });
  console.error = () => {};
  for (const name of [
    "SLACK_WEBHOOK_URL",
    "GOOGLE_SCRIPT_URL",
    "EMAIL_HOST",
    "EMAIL_USER",
    "EMAIL_PASS",
    "ADMIN_EMAIL"
  ]) {
    environment[name] = process.env[name];
    delete process.env[name];
  }
  t.after(() => {
    mongoose.connection.readyState = originalReadyState;
    Registration.findOne = originalMethods.findOne;
    Registration.create = originalMethods.create;
    Registration.updateOne = originalMethods.updateOne;
    console.error = originalConsoleError;
    for (const [name, value] of Object.entries(environment)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  });

  for (const teamSize of [4, 5, 6]) {
    const response = {
      statusCode: null,
      body: null,
      status(code) {
        this.statusCode = code;
        return this;
      },
      json(body) {
        this.body = body;
        return this;
      }
    };
    await createRegistration({ body: createPayload(teamSize) }, response);
    assert.equal(response.statusCode, 201);
  }

  assert.equal(savedRegistrations.length, 3);
  assert.equal(savedRegistrations[0].member5Name, "");
  assert.equal(savedRegistrations[0].member6Name, "");
  assert.equal(savedRegistrations[1].member5Name, "Aman Gill");
  assert.equal(savedRegistrations[1].member5Year, "1st Year");
  assert.equal(savedRegistrations[1].member6Name, "");
  assert.equal(savedRegistrations[2].member5Name, "Aman Gill");
  assert.equal(savedRegistrations[2].member6Name, "Simran Kaur");
  assert.equal(savedRegistrations[2].member6Course, "M.Tech");
});

test("team sizes 4, 5, and 6 validate and map individual roster fields to MongoDB", async () => {
  for (const teamSize of [4, 5, 6]) {
    const payload = createPayload(teamSize);
    assert.deepEqual(validateStep3Fields(payload), {});

    const validation = validateAndNormalizeRegistration(payload);
    assert.equal(validation.valid, true, `team size ${teamSize} should pass backend validation`);
    assert.equal(formatAdditionalMembers(payload), validation.sanitized.additionalMembers);

    const savedRegistration = new Registration({
      ...validation.sanitized,
      ticketId: `HIVE-2027-ROSTER${teamSize}`
    });
    await savedRegistration.validate();

    assert.equal(savedRegistration.member5Name, teamSize >= 5 ? "Aman Gill" : "");
    assert.equal(savedRegistration.member6Name, teamSize >= 6 ? "Simran Kaur" : "");
    assert.equal(
      savedRegistration.additionalMembers,
      teamSize === 4
        ? ""
        : teamSize === 5
          ? "Aman Gill, B.Sc, 1st Year"
          : "Aman Gill, B.Sc, 1st Year\nSimran Kaur, M.Tech, 2nd Year"
    );
  }
});

test("members 5 and 6 require name, course, and year only for selected team sizes", () => {
  const teamOfFive = createPayload(5);
  teamOfFive.member5Course = "";
  const teamOfFiveFrontendErrors = validateStep3Fields(teamOfFive);
  const teamOfFiveBackendErrors = validateAndNormalizeRegistration(teamOfFive).errors;
  assert.ok(teamOfFiveFrontendErrors.member5Course);
  assert.ok(teamOfFiveBackendErrors.member5Course);

  const teamOfSix = createPayload(6);
  teamOfSix.member6Year = "";
  const teamOfSixFrontendErrors = validateStep3Fields(teamOfSix);
  const teamOfSixBackendErrors = validateAndNormalizeRegistration(teamOfSix).errors;
  assert.ok(teamOfSixFrontendErrors.member6Year);
  assert.ok(teamOfSixBackendErrors.member6Year);

  const teamOfFour = createPayload(4);
  assert.deepEqual(validateStep3Fields(teamOfFour), {});
  assert.equal(validateAndNormalizeRegistration(teamOfFour).valid, true);

  const duplicateMember = createPayload(6);
  duplicateMember.member6Name = duplicateMember.member5Name;
  assert.ok(validateStep3Fields(duplicateMember).member6Name);
  assert.ok(validateAndNormalizeRegistration(duplicateMember).errors.member6Name);
});

test("legacy additionalMembers payloads remain accepted and normalized into member fields", () => {
  const legacyPayload = createPayload(6);
  for (const number of ["5", "6"]) {
    delete legacyPayload[`member${number}Name`];
    delete legacyPayload[`member${number}Course`];
    delete legacyPayload[`member${number}Year`];
  }
  legacyPayload.additionalMembers = "Aman Gill, B.Sc, 1st Year\nSimran Kaur, M.Tech, 2nd Year";

  assert.deepEqual(validateStep3Fields(legacyPayload), {});
  const validation = validateAndNormalizeRegistration(legacyPayload);
  assert.equal(validation.valid, true);
  assert.equal(validation.sanitized.member5Name, "Aman Gill");
  assert.equal(validation.sanitized.member5Course, "B.Sc");
  assert.equal(validation.sanitized.member6Name, "Simran Kaur");
  assert.equal(validation.sanitized.member6Year, "2nd Year");
});

test("Google Sheets sync includes individual and legacy-compatible roster fields", async t => {
  const originalFetch = globalThis.fetch;
  const originalScriptUrl = process.env.GOOGLE_SCRIPT_URL;
  const originalSecret = process.env.SHEET_SYNC_SECRET;
  let requestBody;
  globalThis.fetch = async (_url, options) => {
    requestBody = JSON.parse(options.body);
    return { json: async () => ({ success: true }) };
  };
  process.env.GOOGLE_SCRIPT_URL = "https://example.test/sheets";
  process.env.SHEET_SYNC_SECRET = "test-sheet-secret";
  t.after(() => {
    globalThis.fetch = originalFetch;
    if (originalScriptUrl === undefined) delete process.env.GOOGLE_SCRIPT_URL;
    else process.env.GOOGLE_SCRIPT_URL = originalScriptUrl;
    if (originalSecret === undefined) delete process.env.SHEET_SYNC_SECRET;
    else process.env.SHEET_SYNC_SECRET = originalSecret;
  });

  const validation = validateAndNormalizeRegistration(createPayload(6));
  const registration = new Registration({
    ...validation.sanitized,
    ticketId: "HIVE-2027-SHEETS",
    registrationStatus: "submitted",
    verificationStatus: "pending"
  });
  registration.createdAt = new Date("2026-12-08T09:00:00.000Z");
  await syncRegistrationToGoogleSheets(registration);

  assert.equal(requestBody.member5Name, "Aman Gill");
  assert.equal(requestBody.member5Course, "B.Sc");
  assert.equal(requestBody.member6Name, "Simran Kaur");
  assert.equal(requestBody.member6Year, "2nd Year");
  assert.equal(requestBody.additionalMembers, "Aman Gill, B.Sc, 1st Year\nSimran Kaur, M.Tech, 2nd Year");
});
