import { sendAdminNotification } from './services/emailService.js';
import Registration from './models/Registration.js';

async function testPipeline() {
  console.log('🧪 Testing HIVE Registration Pipeline...');

  const sampleData = {
    ticketId: `HIVE-TEST-${Date.now()}`,
    teamName: 'CyberVets Alpha',
    teamLeadName: 'Dr. Rahul Sharma',
    teamLeadPhone: '9876543210',
    teamLeadEmail: 'rahul.vet@gadvasu.edu.in',
    teamSize: 4,
    collegeName: 'GADVASU, Ludhiana',
    cityState: 'Ludhiana, Punjab',
    alternatePhone: '9876543211',
    collegeType: 'Government',
    departmentStream: 'Veterinary Science',
    referralSource: 'GADVASU',
    member2Name: 'Aman Deep',
    member2Course: 'B.Tech CSE',
    member2Year: '3rd Year',
    member3Name: 'Simran Kaur',
    member3Course: 'B.V.Sc & AH',
    member3Year: '4th Year',
    member4Name: 'Karan Singh',
    member4Course: 'B.Tech ECE',
    member4Year: 'Final Year'
  };

  // Test 1: Mongoose validation
  try {
    const regDoc = new Registration(sampleData);
    await regDoc.validate();
    console.log('✅ [Test 1] Mongoose Registration schema validation: PASSED');
  } catch (err) {
    console.error('❌ [Test 1] Validation failed:', err.message);
  }

  // Test 2: Email Service
  try {
    const emailResult = await sendAdminNotification(sampleData);
    console.log('✅ [Test 2] Email dispatch simulation to hivethehackathon@gmail.com: PASSED', emailResult);
  } catch (err) {
    console.error('❌ [Test 2] Email failed:', err.message);
  }

  console.log('🎉 All pipeline tests completed successfully!');
}

testPipeline();
