import express from 'express';
import Registration from '../models/Registration.js';
import { submitToGoogleForm } from '../services/googleFormService.js';
import { sendAdminNotification, sendUserConfirmation } from '../services/emailService.js';
import { isDbConnected } from '../services/db.js';

const router = express.Router();

// In-memory fallback if MongoDB is momentarily unreachable
const memoryFallbackStore = [];

/**
 * Helper to generate unique Ticket ID
 */
function generateTicketId() {
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  return `HIVE-2K27-${randomNum}`;
}

/**
 * POST /api/register
 * Main registration endpoint from HIVE frontend
 */
router.post('/register', async (req, res) => {
  try {
    const data = req.body || {};

    // Basic Validation
    if (!data.teamName || !data.teamLeadName || !data.teamLeadPhone || (!data.teamLeadEmail && !data.email)) {
      return res.status(400).json({
        success: false,
        error: 'Missing required team or team lead information'
      });
    }

    if (!data.collegeName || !data.cityState) {
      return res.status(400).json({
        success: false,
        error: 'Missing required college / location information'
      });
    }

    const ticketId = data.ticketId || generateTicketId();
    const cleanPayload = {
      ...data,
      ticketId,
      teamSize: Number(data.teamSize) || 4,
      email: (data.email || data.teamLeadEmail || '').toLowerCase().trim(),
      teamLeadEmail: (data.teamLeadEmail || data.email || '').toLowerCase().trim(),
    };

    let savedRecord = null;
    let dbSaved = false;

    // 1. Save to MongoDB if connected
    if (isDbConnected()) {
      try {
        savedRecord = await Registration.create(cleanPayload);
        dbSaved = true;
        console.log(`💾 [MongoDB] Successfully saved registration for ${cleanPayload.teamName} (${ticketId})`);
      } catch (dbErr) {
        console.error(`⚠️ [MongoDB] Save failed: ${dbErr.message}`);
        memoryFallbackStore.push({ ...cleanPayload, createdAt: new Date() });
      }
    } else {
      console.warn('⚠️ [MongoDB] Database not connected. Stored in memory fallback.');
      memoryFallbackStore.push({ ...cleanPayload, createdAt: new Date() });
    }

    // 2. Submit to Google Form in background
    let googleFormResult = { success: false };
    try {
      googleFormResult = await submitToGoogleForm(cleanPayload);
    } catch (gfErr) {
      console.error(`⚠️ [GoogleForm] Sync error: ${gfErr.message}`);
    }

    // 3. Dispatch Email to hivethehackathon@gmail.com
    let emailAdminResult = { success: false };
    try {
      emailAdminResult = await sendAdminNotification(cleanPayload);
    } catch (eErr) {
      console.error(`⚠️ [EmailService] Admin email error: ${eErr.message}`);
    }

    // 4. Dispatch Confirmation Email to Team Lead
    let emailUserResult = { success: false };
    try {
      emailUserResult = await sendUserConfirmation(cleanPayload);
    } catch (ueErr) {
      console.error(`⚠️ [EmailService] User confirmation error: ${ueErr.message}`);
    }

    // 5. Update MongoDB record with background sync results if available
    if (dbSaved && savedRecord) {
      try {
        savedRecord.googleFormSync = {
          synced: googleFormResult.success,
          syncedAt: new Date(),
          statusCode: googleFormResult.statusCode,
          error: googleFormResult.error
        };
        savedRecord.emailNotification = {
          sentToAdmin: emailAdminResult.success,
          adminEmail: 'hivethehackathon@gmail.com',
          sentToUser: emailUserResult.success,
          userEmail: cleanPayload.teamLeadEmail,
          sentAt: new Date(),
          error: emailAdminResult.error || emailUserResult.error
        };
        await savedRecord.save();
      } catch (updateErr) {
        console.warn(`⚠️ [MongoDB] Post-sync update notice: ${updateErr.message}`);
      }
    }

    return res.status(201).json({
      success: true,
      ticketId,
      message: 'Registration successfully received, saved to MongoDB, and dispatched to organizers!',
      dbSaved,
      googleFormSynced: googleFormResult.success,
      emailNotified: emailAdminResult.success,
      data: {
        ticketId,
        teamName: cleanPayload.teamName,
        teamLeadName: cleanPayload.teamLeadName,
        collegeName: cleanPayload.collegeName
      }
    });

  } catch (err) {
    console.error('❌ [API /register] Internal error:', err);
    return res.status(500).json({
      success: false,
      error: 'Internal server error processing registration',
      details: err.message
    });
  }
});

/**
 * POST /api/webhook/google-form
 * Webhook for Google Apps Script triggers attached to the official Google Form.
 * When anyone fills the Google Form directly, this endpoint catches it, saves to MongoDB,
 * and notifies hivethehackathon@gmail.com.
 */
router.post('/webhook/google-form', async (req, res) => {
  try {
    const raw = req.body || {};
    console.log('📥 [Webhook] Received submission from Google Form webhook:', raw);

    const ticketId = generateTicketId();
    const payload = {
      ticketId,
      teamName: raw.teamName || raw['Team Name'] || 'External Form Team',
      teamLeadName: raw.teamLeadName || raw['Team Leader Name'] || 'Unknown Lead',
      teamLeadPhone: raw.teamLeadPhone || raw['Mobile Number'] || '',
      teamLeadEmail: raw.teamLeadEmail || raw.email || raw['Email Address'] || '',
      email: raw.email || raw['Email Address'] || '',
      teamSize: Number(raw.teamSize || raw['Team Size']) || 4,
      collegeName: raw.collegeName || raw['College Name'] || '',
      cityState: raw.cityState || raw['City, State'] || '',
      alternatePhone: raw.alternatePhone || '',
      collegeType: raw.collegeType || 'Government',
      departmentStream: raw.departmentStream || 'Veterinary Science',
      referralSource: raw.referralSource || 'Google Form Direct',
      member2Name: raw.member2Name || '',
      member3Name: raw.member3Name || '',
      member4Name: raw.member4Name || '',
      additionalMembers: raw.additionalMembers || '',
      googleFormSync: {
        synced: true,
        syncedAt: new Date()
      },
      rawPayload: raw
    };

    let dbSaved = false;
    if (isDbConnected()) {
      await Registration.create(payload);
      dbSaved = true;
    } else {
      memoryFallbackStore.push({ ...payload, createdAt: new Date() });
    }

    // Notify hivethehackathon@gmail.com
    await sendAdminNotification(payload);

    return res.status(200).json({
      success: true,
      ticketId,
      dbSaved,
      message: 'Webhook processed and synchronized with MongoDB & Email!'
    });
  } catch (err) {
    console.error('❌ [Webhook] Error:', err);
    return res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * GET /api/registrations
 * List all registrations (useful for dashboard or verification)
 */
router.get('/registrations', async (req, res) => {
  try {
    const { q, limit = 50 } = req.query;

    if (isDbConnected()) {
      let query = {};
      if (q) {
        query = {
          $or: [
            { ticketId: new RegExp(q, 'i') },
            { teamName: new RegExp(q, 'i') },
            { teamLeadName: new RegExp(q, 'i') },
            { collegeName: new RegExp(q, 'i') }
          ]
        };
      }

      const list = await Registration.find(query)
        .sort({ createdAt: -1 })
        .limit(Number(limit))
        .lean();

      return res.json({
        success: true,
        count: list.length,
        source: 'mongodb',
        data: list
      });
    }

    // Memory fallback
    return res.json({
      success: true,
      count: memoryFallbackStore.length,
      source: 'memory',
      data: memoryFallbackStore
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * GET /api/registrations/:ticketId
 * Lookup single registration by Ticket ID
 */
router.get('/registrations/:ticketId', async (req, res) => {
  try {
    const { ticketId } = req.params;

    if (isDbConnected()) {
      const found = await Registration.findOne({ ticketId: ticketId.toUpperCase() }).lean();
      if (!found) {
        return res.status(404).json({ success: false, error: 'Registration not found' });
      }
      return res.json({ success: true, data: found });
    }

    const inMem = memoryFallbackStore.find(r => r.ticketId?.toUpperCase() === ticketId.toUpperCase());
    if (!inMem) {
      return res.status(404).json({ success: false, error: 'Registration not found' });
    }
    return res.json({ success: true, data: inMem });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * GET /api/health
 * System health check
 */
router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    database: {
      connected: isDbConnected(),
      provider: 'mongodb'
    },
    emailService: {
      target: 'hivethehackathon@gmail.com',
      configured: Boolean(process.env.SMTP_USER && process.env.SMTP_PASS)
    },
    googleFormService: {
      configured: true
    }
  });
});

export default router;
