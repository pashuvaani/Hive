import assert from "node:assert/strict";
import test from "node:test";
import mongoose from "mongoose";
import nodemailer from "nodemailer";
import Registration from "../models/Registration.js";
import { createRegistration } from "../controllers/registrationController.js";
import {
  createAdminRegistration,
  cancelRegistration,
} from "../controllers/adminController.js";
import {
  sendRegistrationSlackNotification,
  sendCancellationSlackNotification,
} from "../services/slackService.js";

const registrationBody = {
  email: "leader@example.com",
  teamName: "HIVE Test Team",
  teamLeadName: "Team Lead",
  teamLeadPhone: "9876543210",
  teamLeadEmail: "leader@example.com",
  teamSize: "4",
  challengeTrack: "OPEN",
  collegeName: "Test College",
  cityState: "Ludhiana, Punjab",
  alternatePhone: "9876543211",
  collegeType: "Government",
  departmentStream: "Veterinary Science",
  referralSource: "College",
  member2Name: "Member Two",
  member2Course: "B.Tech",
  member2Year: "2nd Year",
  member3Name: "Member Three",
  member3Course: "B.Sc",
  member3Year: "3rd Year",
  member4Name: "Member Four",
  member4Course: "B.V.Sc",
  member4Year: "4th Year",
  additionalMembers: "",
  declarationAccepted: true
};

const callRegistration = async () => {
  const response = {
    statusCode: undefined,
    body: undefined,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    }
  };

  await createRegistration({ body: registrationBody }, response);
  return response;
};

test("sends one detailed Slack notification after a MongoDB save", async (t) => {
  const originalReadyState = mongoose.connection.readyState;
  const originalEnvironment = {
    slack: process.env.SLACK_WEBHOOK_URL,
    sheets: process.env.GOOGLE_SCRIPT_URL,
    sheetSecret: process.env.SHEET_SYNC_SECRET,
    emailHost: process.env.EMAIL_HOST,
    emailPort: process.env.EMAIL_PORT,
    emailUser: process.env.EMAIL_USER,
    emailPass: process.env.EMAIL_PASS,
    adminEmail: process.env.ADMIN_EMAIL
  };
  const originalFetch = globalThis.fetch;
  const savedDocument = {
    _id: "registration-id",
    ...registrationBody,
    createdAt: new Date("2026-12-09T09:00:00.000Z"),
    toObject() {
      return { ...this };
    }
  };
  let mongoSaveCompleted = false;
  let duplicateLookup = null;
  let claimCount = 0;
  let slackRequestCount = 0;
  let slackPayload;

  t.after(() => {
    mongoose.connection.readyState = originalReadyState;
    mongoose.connection.emit("disconnected");
    globalThis.fetch = originalFetch;
    for (const [key, value] of Object.entries({
      SLACK_WEBHOOK_URL: originalEnvironment.slack,
      GOOGLE_SCRIPT_URL: originalEnvironment.sheets,
      SHEET_SYNC_SECRET: originalEnvironment.sheetSecret,
      EMAIL_HOST: originalEnvironment.emailHost,
      EMAIL_PORT: originalEnvironment.emailPort,
      EMAIL_USER: originalEnvironment.emailUser,
      EMAIL_PASS: originalEnvironment.emailPass,
      ADMIN_EMAIL: originalEnvironment.adminEmail
    })) {
      if (value === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = value;
      }
    }
  });

  process.env.SLACK_WEBHOOK_URL = "https://hooks.slack.test/secret";
  process.env.GOOGLE_SCRIPT_URL = "https://sheets.example.test/sync";
  process.env.SHEET_SYNC_SECRET = "test-sheet-secret";
  process.env.EMAIL_HOST = "smtp.example.test";
  process.env.EMAIL_PORT = "587";
  process.env.EMAIL_USER = "sender@example.test";
  process.env.EMAIL_PASS = "email-secret";
  process.env.ADMIN_EMAIL = "admin@example.test";
  mongoose.connection.readyState = 1;
  mongoose.connection.emit("connected");

  t.mock.method(Registration, "findOne", async () => duplicateLookup);
  t.mock.method(Registration, "create", async (payload) => {
    Object.assign(savedDocument, payload);
    mongoSaveCompleted = true;
    duplicateLookup = savedDocument;
    return savedDocument;
  });
  t.mock.method(Registration, "findOneAndUpdate", async (filter) => {
    assert.equal(mongoSaveCompleted, true);
    assert.equal(filter.slackNotificationAttemptedAt, null);
    claimCount += 1;
    if (claimCount > 1) {
      return null;
    }
    return { _id: savedDocument._id };
  });
  t.mock.method(Registration, "updateOne", async (filter, update) => {
    assert.equal(filter._id, savedDocument._id);
    assert.ok(update.$set.slackNotificationSentAt instanceof Date);
    return { matchedCount: 1 };
  });
  t.mock.method(nodemailer, "createTransport", () => ({
    sendMail: async () => ({ accepted: ["admin@example.test"] })
  }));
  t.mock.method(console, "log", () => {});
  globalThis.fetch = async (url, options) => {
    if (url === process.env.GOOGLE_SCRIPT_URL) {
      return { json: async () => ({ success: true }) };
    }

    assert.equal(url, process.env.SLACK_WEBHOOK_URL);
    slackRequestCount += 1;
    slackPayload = JSON.parse(options.body);
    return { ok: true, status: 200 };
  };

  const response = await callRegistration();
  assert.equal(response.statusCode, 201);
  assert.equal(response.body.success, true);
  assert.equal(slackRequestCount, 1);
  assert.equal(slackPayload.blocks[0].text.text, "🎉 New HIVE 2K27 Registration Received!");

  const repeatedNotification = await sendRegistrationSlackNotification(savedDocument);
  assert.equal(repeatedNotification, false);
  assert.equal(slackRequestCount, 1);

  const serializedBlocks = JSON.stringify(slackPayload.blocks);
  for (const detail of [
    response.body.ticketId,
    "09 December 2026",
    "IST",
    "Team Name",
    "HIVE Test Team",
    "Team Leader Email",
    "leader@example.com",
    "Team Leader Phone",
    "9876543210",
    "Team Size",
    "4",
    "College Name",
    "Test College",
    "City and State",
    "Ludhiana, Punjab",
    "Department / Stream",
    "Veterinary Science",
    "Challenge Track",
    "OPEN",
    "Member Two",
    "B.Tech",
    "2nd Year",
    "Member Three",
    "B.Sc",
    "3rd Year",
    "Member Four",
    "B.V.Sc",
    "4th Year",
    "Referral Source",
    "College",
    "Registration Status",
    "submitted",
    "Verification Status",
    "pending"
  ]) {
    assert.ok(serializedBlocks.includes(detail), `missing Slack detail: ${detail}`);
  }

  const duplicateResponse = await callRegistration();
  assert.equal(duplicateResponse.statusCode, 409);
  assert.equal(slackRequestCount, 1);
});

test("keeps a saved registration successful when Slack delivery fails", async (t) => {
  const originalReadyState = mongoose.connection.readyState;
  const originalSlackUrl = process.env.SLACK_WEBHOOK_URL;
  const originalSheetsUrl = process.env.GOOGLE_SCRIPT_URL;
  const originalFetch = globalThis.fetch;
  const savedDocument = {
    _id: "failed-slack-registration",
    ...registrationBody,
    createdAt: new Date()
  };

  t.after(() => {
    mongoose.connection.readyState = originalReadyState;
    mongoose.connection.emit("disconnected");
    globalThis.fetch = originalFetch;
    for (const [key, value] of [
      ["SLACK_WEBHOOK_URL", originalSlackUrl],
      ["GOOGLE_SCRIPT_URL", originalSheetsUrl]
    ]) {
      if (value === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = value;
      }
    }
  });

  process.env.SLACK_WEBHOOK_URL = "https://hooks.slack.test/secret";
  process.env.GOOGLE_SCRIPT_URL = "https://sheets.example.test/sync";
  mongoose.connection.readyState = 1;
  mongoose.connection.emit("connected");

  t.mock.method(Registration, "findOne", async () => null);
  t.mock.method(Registration, "create", async (payload) => ({
    ...savedDocument,
    ...payload,
    toObject() {
      return { ...this };
    }
  }));
  t.mock.method(Registration, "findOneAndUpdate", async () => ({
    _id: savedDocument._id
  }));
  t.mock.method(nodemailer, "createTransport", () => ({
    sendMail: async () => ({ accepted: [] })
  }));
  t.mock.method(console, "error", () => {});
  t.mock.method(console, "log", () => {});
  let slackRequestCount = 0;
  globalThis.fetch = async (url) => {
    if (url === process.env.GOOGLE_SCRIPT_URL) {
      return { json: async () => ({ success: true }) };
    }

    slackRequestCount += 1;
    return { ok: false, status: 503 };
  };

  const response = await callRegistration();
  assert.equal(response.statusCode, 201);
  assert.equal(response.body.success, true);
  assert.equal(slackRequestCount, 1);
});

test("sends detailed Slack notifications for admin new registration and cancellation", async (t) => {
  const originalReadyState = mongoose.connection.readyState;
  const originalSlackUrl = process.env.SLACK_WEBHOOK_URL;
  const originalFetch = globalThis.fetch;

  const sentPayloads = [];
  const storedDoc = {
    _id: "admin-reg-1",
    ticketId: "HIVE-2027-ADMIN001",
    ...registrationBody,
    registrationStatus: "submitted",
    verificationStatus: "pending",
    createdAt: new Date("2026-12-09T09:15:00.000Z"),
    toObject() {
      return { ...this };
    },
  };

  t.after(() => {
    mongoose.connection.readyState = originalReadyState;
    mongoose.connection.emit("disconnected");
    globalThis.fetch = originalFetch;
    if (originalSlackUrl === undefined) {
      delete process.env.SLACK_WEBHOOK_URL;
    } else {
      process.env.SLACK_WEBHOOK_URL = originalSlackUrl;
    }
  });

  process.env.SLACK_WEBHOOK_URL = "https://hooks.slack.test/hive-registration";
  mongoose.connection.readyState = 1;
  mongoose.connection.emit("connected");

  t.mock.method(Registration, "findOne", async () => null);
  t.mock.method(Registration, "create", async (payload) => {
    Object.assign(storedDoc, payload);
    return storedDoc;
  });
  t.mock.method(Registration, "findOneAndUpdate", (filter, update) => {
    if (filter.slackNotificationAttemptedAt === null) {
      return Promise.resolve({ _id: storedDoc._id });
    }
    return {
      lean: async () => ({
        ...storedDoc,
        ...update,
        cancelledAt: update.cancelledAt || new Date("2026-12-09T09:30:00.000Z"),
      }),
    };
  });
  t.mock.method(Registration, "updateOne", async () => ({ matchedCount: 1 }));

  globalThis.fetch = async (url, options) => {
    assert.equal(url, process.env.SLACK_WEBHOOK_URL);
    sentPayloads.push(JSON.parse(options.body));
    return { ok: true, status: 200 };
  };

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

  const createRes = makeRes();
  await createAdminRegistration({ body: registrationBody }, createRes);
  assert.equal(createRes.statusCode, 201);
  assert.equal(createRes.body.slackNotified, true);
  assert.equal(sentPayloads.length, 1);
  assert.equal(
    sentPayloads[0].blocks[0].text.text,
    "🎉 New HIVE 2K27 Registration Received!"
  );

  const cancelRes = makeRes();
  await cancelRegistration(
    { params: { id: storedDoc.ticketId }, body: { reason: "Team withdrew" } },
    cancelRes
  );
  assert.equal(cancelRes.statusCode, 200);
  assert.equal(cancelRes.body.slackNotified, true);
  assert.equal(sentPayloads.length, 2);
  assert.equal(
    sentPayloads[1].blocks[0].text.text,
    "🚫 HIVE 2K27 Registration Cancelled"
  );

  const cancelSerialized = JSON.stringify(sentPayloads[1].blocks);
  for (const expected of [
    storedDoc.ticketId,
    "HIVE Test Team",
    "leader@example.com",
    "Team withdrew",
    "cancelled",
    "IST",
  ]) {
    assert.ok(cancelSerialized.includes(expected), `missing cancel detail: ${expected}`);
  }

  const directCancelOk = await sendCancellationSlackNotification(cancelRes.body.data);
  assert.equal(directCancelOk, true);
  assert.equal(sentPayloads.length, 3);
});

test("admin manual registration triggers email, Google Sheet sync, Slack notification, and duplicate/name checks", async (t) => {
  const originalReadyState = mongoose.connection.readyState;
  const originalEnv = {
    slack: process.env.SLACK_WEBHOOK_URL,
    sheets: process.env.GOOGLE_SCRIPT_URL,
    sheetSecret: process.env.SHEET_SYNC_SECRET,
    emailHost: process.env.EMAIL_HOST,
    emailPort: process.env.EMAIL_PORT,
    emailUser: process.env.EMAIL_USER,
    emailPass: process.env.EMAIL_PASS,
    adminEmail: process.env.ADMIN_EMAIL,
  };
  const originalFetch = globalThis.fetch;

  t.after(() => {
    mongoose.connection.readyState = originalReadyState;
    mongoose.connection.emit("disconnected");
    globalThis.fetch = originalFetch;
    for (const [key, value] of [
      ["SLACK_WEBHOOK_URL", originalEnv.slack],
      ["GOOGLE_SCRIPT_URL", originalEnv.sheets],
      ["SHEET_SYNC_SECRET", originalEnv.sheetSecret],
      ["EMAIL_HOST", originalEnv.emailHost],
      ["EMAIL_PORT", originalEnv.emailPort],
      ["EMAIL_USER", originalEnv.emailUser],
      ["EMAIL_PASS", originalEnv.emailPass],
      ["ADMIN_EMAIL", originalEnv.adminEmail],
    ]) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });

  process.env.SLACK_WEBHOOK_URL = "https://hooks.slack.test/admin-create";
  process.env.GOOGLE_SCRIPT_URL = "https://sheets.example.test/admin-sync";
  process.env.SHEET_SYNC_SECRET = "sheet-secret";
  process.env.EMAIL_HOST = "smtp.example.test";
  process.env.EMAIL_PORT = "587";
  process.env.EMAIL_USER = "sender@example.test";
  process.env.EMAIL_PASS = "email-pass";
  process.env.ADMIN_EMAIL = "admin@example.test";
  mongoose.connection.readyState = 1;
  mongoose.connection.emit("connected");

  let savedRecord = null;
  let sheetSyncedPayload = null;
  let slackCalled = 0;
  let emailSentTo = null;

  t.mock.method(Registration, "findOne", async () => savedRecord);
  t.mock.method(Registration, "create", async (payload) => {
    savedRecord = {
      _id: "admin-full-sync-1",
      ...payload,
      createdAt: new Date("2026-12-09T10:00:00.000Z"),
      toObject() {
        return { ...this };
      },
    };
    return savedRecord;
  });
  t.mock.method(Registration, "findOneAndUpdate", async () => ({
    _id: "admin-full-sync-1",
  }));
  t.mock.method(Registration, "updateOne", async () => ({ matchedCount: 1 }));
  t.mock.method(nodemailer, "createTransport", () => ({
    sendMail: async (mailOptions) => {
      emailSentTo = mailOptions.to;
      return { accepted: [mailOptions.to] };
    },
  }));
  t.mock.method(console, "log", () => {});

  globalThis.fetch = async (url, options) => {
    if (url === process.env.GOOGLE_SCRIPT_URL) {
      sheetSyncedPayload = JSON.parse(options.body);
      return { json: async () => ({ success: true }) };
    }
    assert.equal(url, process.env.SLACK_WEBHOOK_URL);
    slackCalled += 1;
    return { ok: true, status: 200 };
  };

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

  // 1. Short name (<2 chars) is rejected
  const shortRes = makeRes();
  await createAdminRegistration(
    {
      body: {
        ...registrationBody,
        teamLeadName: "A",
      },
    },
    shortRes
  );
  assert.equal(shortRes.statusCode, 400);

  // 1b. Non-numeric member year is rejected in admin registration
  const badYearRes = makeRes();
  await createAdminRegistration(
    {
      body: {
        ...registrationBody,
        member2Year: "Second",
      },
    },
    badYearRes
  );
  assert.equal(badYearRes.statusCode, 400);
  assert.match(badYearRes.body.message, /year must contain at least one number/i);

  // 2. Valid admin manual registration saves to DB and triggers Email + Google Sheet + Slack
  const okRes = makeRes();
  await createAdminRegistration({ body: registrationBody }, okRes);
  assert.equal(okRes.statusCode, 201);
  assert.equal(okRes.body.dbSaved, true);
  assert.equal(okRes.body.emailSent, true);
  assert.equal(okRes.body.sheetSynced, true);
  assert.equal(okRes.body.slackSent, true);
  assert.equal(okRes.body.slackNotified, true);
  assert.equal(emailSentTo, "admin@example.test");
  assert.equal(sheetSyncedPayload.secret, "sheet-secret");
  assert.equal(sheetSyncedPayload.teamName, "HIVE Test Team");
  assert.equal(slackCalled, 1);

  // 3. Duplicate email/phone on second call returns 409
  const dupRes = makeRes();
  await createAdminRegistration({ body: registrationBody }, dupRes);
  assert.equal(dupRes.statusCode, 409);
  assert.equal(dupRes.body.field, "teamName");
  assert.match(dupRes.body.message, /team name already exists/i);
});
