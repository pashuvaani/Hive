import assert from "node:assert/strict";
import test from "node:test";
import mongoose from "mongoose";
import nodemailer from "nodemailer";
import { createRegistration } from "../controllers/registrationController.js";
import Registration from "../models/Registration.js";

const validPayload = {
  idempotencyKey: "test-submit-123456",
  email: "leader@example.com",
  teamName: "Hive Pioneers",
  teamLeadName: "Aarav Sharma",
  teamLeadPhone: "9876543210",
  teamLeadEmail: "leader@example.com",
  teamSize: "5",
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
  additionalMembers: "Aman Gill, B.Sc, 1st Year",
  declarationAccepted: true
};

function createResponse() {
  return {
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
}

function replaceEnvironment(name, value, restore) {
  restore[name] = process.env[name];
  if (value === undefined) {
    delete process.env[name];
  } else {
    process.env[name] = value;
  }
}

test("registration saves first, sends one Slack message, and keeps API responses stable", async t => {
  const originalFetch = globalThis.fetch;
  const originalFindOne = Registration.findOne;
  const originalCreate = Registration.create;
  const originalUpdateOne = Registration.updateOne;
  const originalReadyState = mongoose.connection.readyState;
  const originalCreateTransport = nodemailer.createTransport;
  const originalConsoleError = console.error;
  const originalConsoleLog = console.log;
  const env = {};
  const events = [];
  const slackRequests = [];
  let savedRegistration = null;
  let didClaim = false;

  for (const [name, value] of Object.entries({
    SLACK_WEBHOOK_URL: "https://hooks.slack.com/services/test/webhook",
    GOOGLE_SCRIPT_URL: undefined,
    EMAIL_HOST: undefined,
    EMAIL_USER: undefined,
    EMAIL_PASS: undefined,
    ADMIN_EMAIL: undefined
  })) {
    replaceEnvironment(name, value, env);
  }

  mongoose.connection.readyState = 1;
  Registration.findOne = () => ({
    lean: async () => savedRegistration
  });
  Registration.create = async data => {
    events.push("mongo-save");
    savedRegistration = {
      ...data,
      _id: "registration-test-id",
      ticketId: "HIVE-2027-TEST",
      createdAt: new Date("2026-12-08T08:15:00.000Z")
    };
    return savedRegistration;
  };
  Registration.updateOne = async () => {
    events.push("notification-claim");
    if (didClaim) return { modifiedCount: 0 };
    didClaim = true;
    savedRegistration.slackNotificationAttemptedAt = new Date();
    return { modifiedCount: 1 };
  };
  nodemailer.createTransport = () => ({ sendMail: async () => ({}) });
  console.error = () => {};
  console.log = () => {};
  globalThis.fetch = async (url, options) => {
    assert.match(url, /^https:\/\/hooks\.slack\.com\//);
    events.push("slack-send");
    slackRequests.push(JSON.parse(options.body));
    return { ok: true, status: 200 };
  };

  t.after(() => {
    globalThis.fetch = originalFetch;
    Registration.findOne = originalFindOne;
    Registration.create = originalCreate;
    Registration.updateOne = originalUpdateOne;
    mongoose.connection.readyState = originalReadyState;
    nodemailer.createTransport = originalCreateTransport;
    console.error = originalConsoleError;
    console.log = originalConsoleLog;
    for (const [name, value] of Object.entries(env)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  });

  const firstResponse = createResponse();
  await createRegistration({ body: validPayload }, firstResponse);
  assert.equal(firstResponse.statusCode, 201);
  assert.equal(firstResponse.body.success, true);
  assert.equal(firstResponse.body.ticketId, "HIVE-2027-TEST");
  assert.ok(savedRegistration);
  assert.deepEqual(events.slice(0, 3), ["mongo-save", "notification-claim", "slack-send"]);
  assert.equal(slackRequests.length, 1);

  const blockText = slackRequests[0].blocks
    .map(block => [block.text?.text, ...(block.fields || []).map(field => field.text)])
    .flat()
    .join("\n");
  for (const expected of [
    "🎉 New HIVE 2K27 Registration Received!",
    "HIVE-2027-TEST",
    "1:45 pm",
    "Hive Pioneers",
    "Aarav Sharma",
    "leader@example.com",
    "9876543210",
    "5 members",
    "Punjab Agricultural University",
    "Ludhiana, Punjab",
    "Engineering",
    "OPEN",
    "Aarav Sharma",
    "Riya Kaur",
    "B.Tech",
    "2nd Year",
    "Aman Gill",
    "1st Year",
    "Social Media",
    "submitted",
    "pending"
  ]) {
    assert.ok(blockText.includes(expected), `Slack message should include ${expected}`);
  }
  assert.equal((blockText.match(/Aman Gill/g) || []).length, 1);

  const duplicateResponse = createResponse();
  await createRegistration({ body: validPayload }, duplicateResponse);
  assert.equal(duplicateResponse.statusCode, 409);
  assert.equal(slackRequests.length, 1, "duplicate registration must not notify Slack");
});

test("Slack delivery failure does not roll back a saved registration or change success response", async t => {
  const originalFetch = globalThis.fetch;
  const originalFindOne = Registration.findOne;
  const originalCreate = Registration.create;
  const originalUpdateOne = Registration.updateOne;
  const originalReadyState = mongoose.connection.readyState;
  const originalCreateTransport = nodemailer.createTransport;
  const originalConsoleError = console.error;
  const originalConsoleLog = console.log;
  const env = {};
  let savedRegistration = null;

  for (const [name, value] of Object.entries({
    SLACK_WEBHOOK_URL: "https://hooks.slack.com/services/test/webhook",
    GOOGLE_SCRIPT_URL: undefined,
    EMAIL_HOST: undefined,
    EMAIL_USER: undefined,
    EMAIL_PASS: undefined,
    ADMIN_EMAIL: undefined
  })) {
    replaceEnvironment(name, value, env);
  }

  mongoose.connection.readyState = 1;
  Registration.findOne = () => ({ lean: async () => null });
  Registration.create = async data => {
    savedRegistration = { ...data, _id: "saved-even-if-slack-fails", createdAt: new Date() };
    return savedRegistration;
  };
  Registration.updateOne = async () => ({ modifiedCount: 1 });
  nodemailer.createTransport = () => ({ sendMail: async () => ({}) });
  console.error = () => {};
  console.log = () => {};
  globalThis.fetch = async () => ({ ok: false, status: 503 });

  t.after(() => {
    globalThis.fetch = originalFetch;
    Registration.findOne = originalFindOne;
    Registration.create = originalCreate;
    Registration.updateOne = originalUpdateOne;
    mongoose.connection.readyState = originalReadyState;
    nodemailer.createTransport = originalCreateTransport;
    console.error = originalConsoleError;
    console.log = originalConsoleLog;
    for (const [name, value] of Object.entries(env)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  });

  const response = createResponse();
  await createRegistration({ body: validPayload }, response);
  assert.equal(response.statusCode, 201);
  assert.equal(response.body.success, true);
  assert.ok(savedRegistration, "MongoDB-saved registration remains present");
});
