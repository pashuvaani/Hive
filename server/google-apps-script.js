/**
 * =========================================================================
 * HIVE 2K27 • Google Apps Script Webhook & Instant Email Dispatcher
 * =========================================================================
 * 
 * Instructions to connect your Google Form directly to Email & Backend:
 * 
 * 1. Open your Google Form (or the Google Sheet linked to the form responses).
 * 2. Click the three vertical dots (⋮) in Google Forms, or click 'Extensions' in Google Sheets.
 * 3. Click 'Apps Script'.
 * 4. Delete any code in the editor, and paste this entire code.
 * 5. Click 'Save' (💾 icon).
 * 6. Click 'Triggers' (⏰ alarm clock icon on the left sidebar).
 * 7. Click '+ Add Trigger' (bottom right button).
 * 8. Set:
 *    - Function: onFormSubmit
 *    - Event Source: From spreadsheet (or From form)
 *    - Event Type: On form submit
 * 9. Click 'Save' and grant permissions.
 * 
 * Done! Every time someone submits your Google Form:
 * 1. An instant email with all squad details will be sent directly to:
 *    hivethehackthone@gmail.com
 * 2. It will also relay to your MongoDB backend webhook.
 * =========================================================================
 */

var ADMIN_NOTIFICATION_EMAIL = 'hivethehackthone@gmail.com';
var BACKEND_WEBHOOK_URL = 'http://localhost:5000/api/webhook/google-form'; // Replace with production URL when deployed

function onFormSubmit(e) {
  try {
    var payload = {
      submittedAt: new Date().toISOString()
    };

    if (e && e.response) {
      // From Form Event
      var response = e.response;
      var itemResponses = response.getItemResponses();
      payload.email = response.getRespondentEmail() || '';

      for (var i = 0; i < itemResponses.length; i++) {
        var itemResponse = itemResponses[i];
        var questionTitle = itemResponse.getItem().getTitle();
        var answer = itemResponse.getResponse();
        payload[questionTitle] = answer;
        normalizeField(payload, questionTitle, answer);
      }
    } else if (e && e.namedValues) {
      // From Spreadsheet Event
      for (var key in e.namedValues) {
        var val = e.namedValues[key];
        var answerVal = Array.isArray(val) ? val.join(', ') : val;
        payload[key] = answerVal;
        normalizeField(payload, key, answerVal);
      }
    }

    // 1. DIRECT INSTANT EMAIL DISPATCH VIA GOOGLE CLOUD
    try {
      var teamName = payload.teamName || 'Unknown Team';
      var leadName = payload.teamLeadName || payload.leaderName || 'Unknown Lead';
      var phone = payload.teamLeadPhone || payload.phone || 'N/A';
      var leadEmail = payload.teamLeadEmail || payload.email || 'N/A';
      var college = payload.collegeName || 'N/A';
      var city = payload.cityState || 'N/A';
      var size = payload.teamSize || '4';

      var subject = '🐝 [HIVE 2K27 NEW REGISTRATION] Team ' + teamName + ' - ' + leadName;
      var plainBody = 
        'HIVE 2K27 NEW REGISTRATION RECEIVED\n' +
        '===================================\n\n' +
        'Team Name: ' + teamName + '\n' +
        'Team Size: ' + size + ' Members\n' +
        'Team Lead: ' + leadName + '\n' +
        'Lead Phone: ' + phone + '\n' +
        'Lead Email: ' + leadEmail + '\n' +
        'College / University: ' + college + '\n' +
        'City & State: ' + city + '\n' +
        'Registration Time: ' + new Date().toLocaleString() + '\n\n' +
        'Full registration answers:\n' +
        JSON.stringify(payload, null, 2);

      MailApp.sendEmail({
        to: ADMIN_NOTIFICATION_EMAIL,
        subject: subject,
        body: plainBody
      });
      Logger.log('✅ Instant notification email sent to ' + ADMIN_NOTIFICATION_EMAIL);
    } catch (mailErr) {
      Logger.log('⚠️ MailApp error: ' + mailErr.toString());
    }

    // 2. BACKEND WEBHOOK RELAY
    try {
      var options = {
        method: 'post',
        contentType: 'application/json',
        payload: JSON.stringify(payload),
        muteHttpExceptions: true
      };
      UrlFetchApp.fetch(BACKEND_WEBHOOK_URL, options);
    } catch (whErr) {
      Logger.log('Backend webhook notice: ' + whErr.toString());
    }

  } catch (error) {
    Logger.log('Error in onFormSubmit: ' + error.toString());
  }
}

function normalizeField(payload, title, val) {
  var t = title.toLowerCase();
  if (t.indexOf('team name') !== -1) payload.teamName = val;
  else if (t.indexOf('leader') !== -1 && t.indexOf('name') !== -1) payload.teamLeadName = val;
  else if (t.indexOf('mobile') !== -1 || t.indexOf('phone') !== -1) payload.teamLeadPhone = val;
  else if (t.indexOf('email') !== -1 && !payload.teamLeadEmail) payload.teamLeadEmail = val;
  else if (t.indexOf('college') !== -1 || t.indexOf('university') !== -1) payload.collegeName = val;
  else if (t.indexOf('city') !== -1) payload.cityState = val;
  else if (t.indexOf('team size') !== -1) payload.teamSize = val;
}

export { onFormSubmit };
