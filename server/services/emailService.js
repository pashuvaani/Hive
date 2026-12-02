import nodemailer from 'nodemailer';

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'hivethehackthone@gmail.com';

/**
 * Create transporter based on environment configuration.
 * Supports Gmail, Custom SMTP, or falls back to simulation mode.
 */
function createTransporter() {
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = parseInt(process.env.SMTP_PORT || '465', 10);
  const secure = process.env.SMTP_SECURE !== 'false';
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    return null; // Simulation mode
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    tls: {
      rejectUnauthorized: false
    }
  });
}

/**
 * Send notification email to the Hackathon Organizing Committee at hivethehackathon@gmail.com
 */
export async function sendAdminNotification(registration) {
  const transporter = createTransporter();

  const {
    ticketId,
    teamName,
    teamLeadName,
    teamLeadPhone,
    teamLeadEmail,
    email,
    teamSize,
    collegeName,
    cityState,
    alternatePhone,
    collegeType,
    departmentStream,
    referralSource,
    member2Name,
    member2Course,
    member2Year,
    member3Name,
    member3Course,
    member3Year,
    member4Name,
    member4Course,
    member4Year,
    additionalMembers,
    createdAt
  } = registration;

  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>New HIVE 2K27 Registration</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #080C14; color: #E2E8F0; margin: 0; padding: 24px; }
    .card { max-width: 650px; margin: 0 auto; background: #0F172A; border: 2px solid #00F0FF; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 40px rgba(0,240,255,0.25); }
    .header { background: linear-gradient(135deg, #00F0FF 0%, #818CF8 100%); color: #080C14; padding: 24px; text-align: center; }
    .header h1 { margin: 0; font-size: 24px; font-weight: 900; letter-spacing: 1px; }
    .header p { margin: 6px 0 0; font-size: 13px; font-weight: 700; opacity: 0.9; }
    .body { padding: 24px; }
    .badge { display: inline-block; background: #080C14; border: 1px solid #00F0FF; color: #00F0FF; padding: 6px 14px; border-radius: 999px; font-family: monospace; font-weight: 800; font-size: 14px; margin-bottom: 20px; }
    .section-title { font-size: 12px; font-family: monospace; text-transform: uppercase; letter-spacing: 1.5px; color: #00F0FF; margin-top: 20px; margin-bottom: 10px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 6px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 12px; }
    td { padding: 8px 10px; font-size: 13px; vertical-align: top; }
    td.label { color: #94A3B8; width: 38%; font-weight: 600; }
    td.value { color: #FFFFFF; font-weight: 700; }
    .roster-card { background: #080C14; border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; padding: 12px; margin-bottom: 8px; }
    .footer { background: #080C14; padding: 16px; text-align: center; font-size: 11px; color: #64748B; border-top: 1px solid rgba(255,255,255,0.1); }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <h1>🐝 NEW TEAM REGISTRATION</h1>
      <p>HIVE 2K27 • HEALTH INNOVATION VETERINARY ENGINEERING</p>
    </div>

    <div class="body">
      <div style="text-align: center;">
        <span class="badge">TICKET ID: ${ticketId}</span>
      </div>

      <div class="section-title">1. TEAM & LEAD DETAILS</div>
      <table>
        <tr><td class="label">Team Name:</td><td class="value">${teamName}</td></tr>
        <tr><td class="label">Team Size:</td><td class="value">${teamSize} Members</td></tr>
        <tr><td class="label">Team Lead:</td><td class="value">${teamLeadName}</td></tr>
        <tr><td class="label">Lead Mobile:</td><td class="value"><a href="tel:${teamLeadPhone}" style="color:#00F0FF;">${teamLeadPhone}</a></td></tr>
        <tr><td class="label">Lead Email:</td><td class="value"><a href="mailto:${teamLeadEmail || email}" style="color:#00F0FF;">${teamLeadEmail || email}</a></td></tr>
        <tr><td class="label">Alternate Contact:</td><td class="value">${alternatePhone || 'N/A'}</td></tr>
      </table>

      <div class="section-title">2. INSTITUTION & ACADEMIC INFO</div>
      <table>
        <tr><td class="label">College / University:</td><td class="value">${collegeName}</td></tr>
        <tr><td class="label">City & State:</td><td class="value">${cityState}</td></tr>
        <tr><td class="label">Institution Type:</td><td class="value">${collegeType || 'Government'}</td></tr>
        <tr><td class="label">Department / Stream:</td><td class="value">${departmentStream || 'Veterinary Science'}</td></tr>
        <tr><td class="label">Referral Source:</td><td class="value">${referralSource || 'GADVASU'}</td></tr>
      </table>

      <div class="section-title">3. SQUAD ROSTER</div>
      
      <div class="roster-card">
        <strong style="color: #00F0FF;">Member 1 (Lead):</strong> ${teamLeadName}<br />
        <span style="color:#94A3B8; font-size: 12px;">Email: ${teamLeadEmail || email} • Phone: ${teamLeadPhone}</span>
      </div>

      ${member2Name ? `
      <div class="roster-card">
        <strong style="color: #818CF8;">Member 2:</strong> ${member2Name}<br />
        <span style="color:#94A3B8; font-size: 12px;">Course: ${member2Course || 'N/A'} • Year: ${member2Year || 'N/A'}</span>
      </div>` : ''}

      ${member3Name ? `
      <div class="roster-card">
        <strong style="color: #818CF8;">Member 3:</strong> ${member3Name}<br />
        <span style="color:#94A3B8; font-size: 12px;">Course: ${member3Course || 'N/A'} • Year: ${member3Year || 'N/A'}</span>
      </div>` : ''}

      ${member4Name ? `
      <div class="roster-card">
        <strong style="color: #818CF8;">Member 4:</strong> ${member4Name}<br />
        <span style="color:#94A3B8; font-size: 12px;">Course: ${member4Course || 'N/A'} • Year: ${member4Year || 'N/A'}</span>
      </div>` : ''}

      ${additionalMembers ? `
      <div class="roster-card">
        <strong style="color: #F59E0B;">Additional Members (5 & 6):</strong><br />
        <span style="color:#E2E8F0; font-size: 12px;">${additionalMembers}</span>
      </div>` : ''}

      <div class="section-title">4. REGISTRATION TIMESTAMP</div>
      <table>
        <tr><td class="label">Registered At:</td><td class="value">${new Date(createdAt || Date.now()).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</td></tr>
      </table>
    </div>

    <div class="footer">
      Organized by <strong>PashuVaani Tech Pvt. Ltd.</strong> in collaboration with <strong>GADVASU, Ludhiana</strong>.<br />
      Direct notifications sent to <strong>hivethehackthone@gmail.com</strong>
    </div>
  </div>
</body>
</html>
  `;

  if (!transporter) {
    console.log('\n================================================================');
    console.log(`📧 [EMAIL SIMULATION] New registration notification for ADMIN (${ADMIN_EMAIL}):`);
    console.log(`   Subject: 🐝 [NEW REGISTRATION] Team ${teamName} (${ticketId}) - HIVE 2K27`);
    console.log(`   Team: ${teamName} | Lead: ${teamLeadName} (${teamLeadPhone}, ${teamLeadEmail})`);
    console.log(`   College: ${collegeName}, ${cityState}`);
    console.log(`   (Note: Set SMTP_USER & SMTP_PASS in .env to deliver real emails via Gmail/SMTP)`);
    console.log('================================================================\n');
    return { success: true, simulated: true };
  }

  try {
    const info = await transporter.sendMail({
      from: `"HIVE 2K27 System" <${process.env.SMTP_USER || ADMIN_EMAIL}>`,
      to: ADMIN_EMAIL,
      subject: `🐝 [NEW REGISTRATION] Team ${teamName} (${ticketId}) - HIVE 2K27`,
      html: htmlContent
    });

    console.log(`✅ [EmailService] Admin notification delivered to ${ADMIN_EMAIL} (MsgId: ${info.messageId})`);
    return { success: true, messageId: info.messageId };
  } catch (err) {
    console.error(`⚠️ [EmailService] Failed to send email to ${ADMIN_EMAIL}: ${err.message}`);
    return { success: false, error: err.message };
  }
}

/**
 * Send participant ticket & confirmation pass to Team Lead
 */
export async function sendUserConfirmation(registration) {
  const transporter = createTransporter();
  const targetEmail = registration.teamLeadEmail || registration.email;

  if (!targetEmail) return { success: false, error: 'No user email provided' };

  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Your HIVE 2K27 Pass</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #080C14; color: #E2E8F0; margin: 0; padding: 24px; }
    .card { max-width: 600px; margin: 0 auto; background: #0F172A; border: 2px solid #00F0FF; border-radius: 16px; overflow: hidden; }
    .header { background: #080C14; border-bottom: 2px solid #00F0FF; padding: 24px; text-align: center; }
    .ticket { background: #080C14; border: 2px dashed #00F0FF; border-radius: 12px; padding: 20px; text-align: center; margin: 20px 0; }
    .ticket-id { font-size: 28px; font-weight: 900; color: #00F0FF; letter-spacing: 2px; font-family: monospace; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <h1 style="color: #00F0FF; margin: 0;">🎉 REGISTRATION CONFIRMED!</h1>
      <p style="color: #94A3B8; margin: 8px 0 0;">Welcome to HIVE 2K27 @ GADVASU, Ludhiana</p>
    </div>
    <div style="padding: 24px;">
      <p>Dear <strong>${registration.teamLeadName}</strong> and squad,</p>
      <p>Your team <strong>"${registration.teamName}"</strong> has been successfully registered for <strong>HIVE 2K27</strong> — the premier 48-Hour Interdisciplinary Veterinary & Engineering Hackathon.</p>
      
      <div class="ticket">
        <div style="font-size: 11px; color: #94A3B8; text-transform: uppercase; letter-spacing: 1.5px;">OFFICIAL TEAM PASS</div>
        <div class="ticket-id">${registration.ticketId}</div>
        <div style="color: #818CF8; font-size: 13px; font-weight: bold; margin-top: 6px;">${registration.collegeName}</div>
      </div>

      <h3 style="color: #00F0FF; font-size: 14px; text-transform: uppercase;">Next Steps for Your Squad:</h3>
      <ul style="color: #CBD5E1; font-size: 13px; line-height: 1.6;">
        <li>Keep your <strong>Ticket ID (${registration.ticketId})</strong> safe for on-campus verification.</li>
        <li>Review the <strong>16 Official Problem Statements</strong> at the challenges portal.</li>
        <li>Ensure your squad includes at least one engineering/tech participant.</li>
        <li>Organizers will reach out on your registered phone (<strong>${registration.teamLeadPhone}</strong>) for screening updates.</li>
      </ul>

      <p style="margin-top: 24px; font-size: 12px; color: #94A3B8;">Questions? Email us directly at <a href="mailto:hivethehackthone@gmail.com" style="color:#00F0FF;">hivethehackthone@gmail.com</a>.</p>
    </div>
  </div>
</body>
</html>
  `;

  if (!transporter) {
    console.log(`📧 [EMAIL SIMULATION] Participant confirmation pass logged for ${targetEmail}`);
    return { success: true, simulated: true };
  }

  try {
    const info = await transporter.sendMail({
      from: `"HIVE 2K27 Organizers" <${process.env.SMTP_USER || ADMIN_EMAIL}>`,
      to: targetEmail,
      subject: `🎉 Registration Confirmed: Team ${registration.teamName} (${registration.ticketId}) | HIVE 2K27`,
      html: htmlContent
    });
    console.log(`✅ [EmailService] Confirmation email sent to ${targetEmail}`);
    return { success: true, messageId: info.messageId };
  } catch (err) {
    console.error(`⚠️ [EmailService] Failed to send email to ${targetEmail}: ${err.message}`);
    return { success: false, error: err.message };
  }
}
