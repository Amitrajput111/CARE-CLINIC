const http = require('http');

const BASE_URL = 'http://localhost:5000/api';

async function makeRequest(path, options = {}) {
  const url = new URL(`${BASE_URL}${path}`);
  const payload = options.body ? JSON.stringify(options.body) : null;

  const reqOptions = {
    method: options.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  };

  if (payload) {
    reqOptions.headers['Content-Length'] = Buffer.byteLength(payload);
  }

  return new Promise((resolve, reject) => {
    const req = http.request(url, reqOptions, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          resolve({ status: res.statusCode, data: parsed });
        } catch (e) {
          resolve({ status: res.statusCode, raw: data });
        }
      });
    });

    req.on('error', (err) => reject(err));

    if (payload) {
      req.write(payload);
    }
    req.end();
  });
}

async function runTests() {
  console.log('--- Starting CARE CLINIC Backend API Tests ---\n');
  let passed = 0;
  let failed = 0;

  function assert(condition, testName, details = '') {
    if (condition) {
      console.log(`PASS: ${testName}`);
      passed++;
    } else {
      console.error(`FAIL: ${testName} - ${details}`);
      failed++;
    }
  }

  try {
    // Test 1: Health Check
    const health = await makeRequest('/health');
    assert(health.status === 200 && health.data.status === 'healthy', 'Health Check endpoint returns 200');

    // Test 2: Get Doctors
    const doctorsRes = await makeRequest('/doctors');
    assert(doctorsRes.status === 200 && Array.isArray(doctorsRes.data.doctors), 'GET /doctors returns doctor list', `Count: ${doctorsRes.data?.count}`);
    const firstDoctor = doctorsRes.data.doctors[0];

    // Test 3: Get Doctor by Slug
    if (firstDoctor) {
      const docSlugRes = await makeRequest(`/doctors/${firstDoctor.slug}`);
      assert(docSlugRes.status === 200 && docSlugRes.data.doctor.name === firstDoctor.name, 'GET /doctors/:slug returns doctor details');

      // Test 4: Available Slots
      const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
      const slotsRes = await makeRequest(`/doctors/${firstDoctor._id}/available-slots?date=${tomorrow}`);
      assert(slotsRes.status === 200 && Array.isArray(slotsRes.data.slots), 'GET /doctors/:id/available-slots calculates live slots');
    }

    // Test 5: Get Services
    const servicesRes = await makeRequest('/services');
    assert(servicesRes.status === 200 && Array.isArray(servicesRes.data.services), 'GET /services returns health checkup packages');

    // Test 6: Auth - Register & Login
    const testEmail = `test.user.${Date.now()}@example.com`;
    const regRes = await makeRequest('/auth/register', {
      method: 'POST',
      body: {
        name: 'Test Patient',
        email: testEmail,
        password: 'Password@123',
        phone: '+91 99999 88888'
      }
    });
    assert(regRes.status === 201 && regRes.data.token, 'POST /auth/register creates user and returns JWT');

    const loginRes = await makeRequest('/auth/login', {
      method: 'POST',
      body: {
        email: testEmail,
        password: 'Password@123'
      }
    });
    assert(loginRes.status === 200 && loginRes.data.token, 'POST /auth/login returns valid token');
    const userToken = loginRes.data.token;

    // Test 7: Protected Route /auth/me
    const meRes = await makeRequest('/auth/me', {
      headers: { Authorization: `Bearer ${userToken}` }
    });
    assert(meRes.status === 200 && meRes.data.user.email === testEmail, 'GET /auth/me returns authenticated user profile');

    // Test 8: Admin Login & Protected Stats
    const adminLoginRes = await makeRequest('/auth/login', {
      method: 'POST',
      body: {
        email: 'admin@careclinic.in',
        password: 'Admin@123password'
      }
    });
    assert(adminLoginRes.status === 200 && adminLoginRes.data.user.role === 'admin', 'Admin login successful');
    const adminToken = adminLoginRes.data.token;

    const statsRes = await makeRequest('/admin/stats', {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    assert(statsRes.status === 200 && statsRes.data.stats, 'GET /admin/stats accessible with Admin JWT');

    // Test 9: Create Appointment
    if (firstDoctor) {
      const bookDate = new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0];
      const appointmentRes = await makeRequest('/appointments', {
        method: 'POST',
        body: {
          patientName: 'Kavita Iyer',
          patientEmail: 'kavita.iyer@example.com',
          patientPhone: '9876543210',
          patientAge: 32,
          patientGender: 'Female',
          doctor: firstDoctor._id,
          appointmentDate: bookDate,
          appointmentTime: '09:00 AM',
          consultationType: 'in-person',
          symptoms: 'Routine check'
        }
      });
      assert(appointmentRes.status === 201 && appointmentRes.data.appointment.bookingId, 'POST /appointments creates booking with reference code');

      // Test 10: Double Booking Conflict Test
      const collisionRes = await makeRequest('/appointments', {
        method: 'POST',
        body: {
          patientName: 'Duplicate Tester',
          patientEmail: 'dup@example.com',
          patientPhone: '9876543211',
          doctor: firstDoctor._id,
          appointmentDate: bookDate,
          appointmentTime: '09:00 AM'
        }
      });
      assert(collisionRes.status === 409, 'Double booking rejected with 409 Conflict status');
    }

    // Test 11: Contact Form Submission
    const contactRes = await makeRequest('/contact', {
      method: 'POST',
      body: {
        name: 'Rahul Dravid',
        email: 'rahul@example.com',
        phone: '9845012345',
        subject: 'Query on vaccination schedule',
        message: 'Can I walk in tomorrow for hepatitis booster vaccination?'
      }
    });
    assert(contactRes.status === 201, 'POST /contact submits message');

    console.log(`\n========================================`);
    console.log(`Test Summary: ${passed} Passed, ${failed} Failed`);
    console.log(`========================================\n`);

    if (failed > 0) process.exit(1);
    process.exit(0);
  } catch (error) {
    console.error('Test execution failed with error:', error);
    process.exit(1);
  }
}

runTests();
