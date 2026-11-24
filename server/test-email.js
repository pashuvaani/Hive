import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { sendAdminNotification } from './services/emailService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

async function verifyEmail() {
  console.log('\n=============================================================');
  console.log('📧 TESTING LIVE EMAIL DISPATCH TO hivethehackathon@gmail.com');
  console.log('=============================================================');
  console.log(`SMTP_USER: ${process.env.SMTP_USER || 'Not set'}`);
  console.log(`SMTP_PASS: ${process.env.SMTP_PASS ? '******** (Set)' : 'MISSING / EMPTY'}`);
  console.log('=============================================================\n');

  if (!process.env.SMTP_PASS) {
    console.log('⚠️ [Notice] SMTP_PASS is currently empty in server/.env.');
    console.log('To send real emails to your Gmail inbox:');
    console.log('1. Go to: https://myaccount.google.com/apppasswords');
    console.log('2. Create an App Password named "HIVE"');
    console.log('3. Paste the 16-letter password into server/.env (SMTP_PASS=...)');
    console.log('4. Run this test again: node server/test-email.js\n');
    return;
  }

  const mockTeam = {
    ticketId: `HIVE-2K27-${Math.floor(100000 + Math.random() * 900000)}`,
    teamName: 'Live Test Squad',
    teamLeadName: 'Dr. Test Leader',
    teamLeadPhone: '9876543210',
    teamLeadEmail: 'hivethehackathon@gmail.com',
    teamSize: 4,
    collegeName: 'GADVASU Ludhiana',
    cityState: 'Ludhiana, Punjab',
    alternatePhone: '9876543211',
    collegeType: 'Government',
    departmentStream: 'Veterinary Science',
    referralSource: 'Live Verification',
    member2Name: 'Aman Sharma',
    member2Course: 'B.Tech CSE',
    member2Year: '3rd Year',
    member3Name: 'Priya Kaur',
    member3Course: 'B.V.Sc & AH',
    member3Year: '4th Year',
    member4Name: 'Rohan Verma',
    member4Course: 'B.Tech ECE',
    member4Year: 'Final Year'
  };

  console.log('⏳ Sending test email through Gmail SMTP...');
  const result = await sendAdminNotification(mockTeam);

  if (result.success && !result.simulated) {
    console.log('🎉 SUCCESS! Real email was sent to hivethehackathon@gmail.com!');
    console.log(`Message ID: ${result.messageId}`);
    console.log('👉 Check your Gmail inbox (and Spam folder just in case)!');
  } else {
    console.log('⚠️ Result:', result);
  }
}

verifyEmail();
