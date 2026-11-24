import axios from 'axios';

export const GOOGLE_FORM_ACTION_URL = 
  process.env.GOOGLE_FORM_ACTION_URL || 
  'https://docs.google.com/forms/d/e/1FAIpQLSersrgN8RHtDVWBywYQQFuyxxC4Ku09zkVdKHRTIc-RpuLjtA/formResponse';

/**
 * Submit registration payload directly to the official HIVE Google Form.
 * Maps all data to the form's exact entry IDs.
 */
export async function submitToGoogleForm(data) {
  try {
    const params = new URLSearchParams();

    // Map each field to its Google Form entry ID
    params.append('entry.211230778', data.teamName || '');
    params.append('entry.2061982183', data.teamLeadName || '');
    params.append('entry.2012235050', data.teamLeadPhone || '');
    params.append('entry.2131613112', data.teamLeadEmail || data.email || '');
    params.append('entry.1022219137', String(data.teamSize || '4'));
    params.append('entry.519042696', data.collegeName || '');
    params.append('entry.1288262673', data.cityState || '');
    params.append('entry.51752298', data.alternatePhone || '');

    // Team Members
    params.append('entry.494793203', data.member2Name || '');
    params.append('entry.1169937770', data.member2Course || '');
    params.append('entry.1471410789', data.member2Year || '');

    params.append('entry.1630175185', data.member3Name || '');
    params.append('entry.181503089', data.member3Course || '');
    params.append('entry.375554815', data.member3Year || '');

    params.append('entry.405935015', data.member4Name || '');
    params.append('entry.211630648', data.member4Course || '');
    params.append('entry.2023611595', data.member4Year || '');

    if (data.additionalMembers) {
      params.append('entry.1160661774', data.additionalMembers);
    }

    params.append('entry.1234486029', data.collegeType || 'Government');
    params.append('entry.501653192', data.departmentStream || 'Veterinary Science');
    params.append('entry.31589602', data.referralSource || 'GADVASU');
    params.append('entry.1361262751', data.detailsCorrect || 'Yes');
    params.append('entry.357741873', data.agreeParticipate || 'Yes');
    params.append(
      'entry.1868302207', 
      "I confirm that the information provided is accurate and that I agree to the event's registration and participation guidelines."
    );
    params.append('emailAddress', data.email || data.teamLeadEmail || '');

    console.log(`📤 [GoogleForm] Dispatching registration for team: "${data.teamName}"...`);

    const response = await axios.post(GOOGLE_FORM_ACTION_URL, params.toString(), {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) HIVE-Server/1.0'
      },
      maxRedirects: 5,
      timeout: 10000,
      validateStatus: (status) => status >= 200 && status < 400
    });

    console.log(`✅ [GoogleForm] Successfully posted to Google Form (Status ${response.status})`);
    return {
      success: true,
      statusCode: response.status
    };
  } catch (err) {
    console.error(`⚠️ [GoogleForm] Submission warning: ${err.message}`);
    return {
      success: false,
      error: err.message,
      statusCode: err.response?.status
    };
  }
}
