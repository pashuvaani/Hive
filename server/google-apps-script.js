/**
 * =========================================================================
 * HIVE 2K27 • Google Apps Script Webhook
 * =========================================================================
 * 
 * Instructions to connect your Google Form directly to MongoDB & Email:
 * 
 * 1. Open your Google Form (or the Google Sheet linked to the form responses).
 * 2. Click the three vertical dots (⋮) in Google Forms, or click 'Extensions' in Google Sheets.
 * 3. Click 'Apps Script'.
 * 4. Delete any code in the editor, and paste the entire code below.
 * 5. Replace 'YOUR_BACKEND_URL' with your server URL (e.g., https://your-server.onrender.com or http://your-ip:5000).
 * 6. Click 'Save' (💾 icon).
 * 7. Click 'Triggers' (⏰ alarm clock icon on the left sidebar).
 * 8. Click '+ Add Trigger' (bottom right button).
 * 9. Set:
 *    - Function: onFormSubmit
 *    - Event Source: From form
 *    - Event Type: On form submit
 * 10. Click 'Save' and grant permissions.
 * 
 * Done! Every time someone submits your Google Form, it will immediately
 * be sent to your MongoDB backend and trigger an email to hivethehackathon@gmail.com.
 * =========================================================================
 */

var BACKEND_WEBHOOK_URL = 'http://localhost:5000/api/webhook/google-form'; // Replace with your production domain

function onFormSubmit(e) {
  try {
    var response = e.response;
    var itemResponses = response.getItemResponses();
    var payload = {
      email: response.getRespondentEmail() || ''
    };

    // Extract all question answers
    for (var i = 0; i < itemResponses.length; i++) {
      var itemResponse = itemResponses[i];
      var questionTitle = itemResponse.getItem().getTitle();
      var answer = itemResponse.getResponse();
      
      // Store in payload
      payload[questionTitle] = answer;

      // Normalize common fields
      if (questionTitle.toLowerCase().indexOf('team name') !== -1) {
        payload.teamName = answer;
      } else if (questionTitle.toLowerCase().indexOf('leader') !== -1 && questionTitle.toLowerCase().indexOf('name') !== -1) {
        payload.teamLeadName = answer;
      } else if (questionTitle.toLowerCase().indexOf('mobile') !== -1 || questionTitle.toLowerCase().indexOf('phone') !== -1) {
        payload.teamLeadPhone = answer;
      } else if (questionTitle.toLowerCase().indexOf('email') !== -1) {
        payload.teamLeadEmail = answer;
      } else if (questionTitle.toLowerCase().indexOf('college') !== -1 || questionTitle.toLowerCase().indexOf('university') !== -1) {
        payload.collegeName = answer;
      } else if (questionTitle.toLowerCase().indexOf('city') !== -1) {
        payload.cityState = answer;
      } else if (questionTitle.toLowerCase().indexOf('team size') !== -1) {
        payload.teamSize = answer;
      }
    }

    // Send HTTP POST to HIVE Backend Webhook
    var options = {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    };

    var serverResponse = UrlFetchApp.fetch(BACKEND_WEBHOOK_URL, options);
    Logger.log('HIVE Webhook response: ' + serverResponse.getContentText());

  } catch (error) {
    Logger.log('Error dispatching to HIVE webhook: ' + error.toString());
  }
}

export { onFormSubmit };

