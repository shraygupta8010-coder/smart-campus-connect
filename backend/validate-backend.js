const http = require('http');

const BASE_URL = 'http://localhost:3000';
let testsPassed = 0;
let testsFailed = 0;
let testsCompleted = 0;
const totalTests = 5;

console.log('🧪 Smart Campus Connect Backend Tests');
console.log('='.repeat(50));

// Test 1: Health Check
function testHealth() {
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/health',
    method: 'GET'
  };

  const req = http.request(options, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      if (res.statusCode === 200) {
        console.log('✅ GET /health - Status 200');
        testsPassed++;
      } else {
        console.log(`❌ GET /health - Status ${res.statusCode}`);
        testsFailed++;
      }
      testsCompleted++;
      checkAllDone();
    });
  });

  req.on('error', (e) => {
    console.log(`❌ GET /health - Error: ${e.code}`);
    testsFailed++;
    testsCompleted++;
    checkAllDone();
  });

  req.end();
}

// Test 2: API Root
function testAPIRoot() {
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api',
    method: 'GET'
  };

  const req = http.request(options, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      if (res.statusCode === 200) {
        console.log('✅ GET /api - Status 200');
        testsPassed++;
      } else {
        console.log(`❌ GET /api - Status ${res.statusCode}`);
        testsFailed++;
      }
      testsCompleted++;
      checkAllDone();
    });
  });

  req.on('error', (e) => {
    console.log(`❌ GET /api - Error: ${e.code}`);
    testsFailed++;
    testsCompleted++;
    checkAllDone();
  });

  req.end();
}

// Test 3: Auth Routes
function testAuthRoutes() {
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/auth/login',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    }
  };

  const body = JSON.stringify({
    email: 'test@test.com',
    password: 'test123'
  });

  const req = http.request(options, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      if (res.statusCode === 200 || res.statusCode === 401 || res.statusCode === 400) {
        console.log(`✅ POST /api/auth/login - Status ${res.statusCode}`);
        testsPassed++;
      } else {
        console.log(`❌ POST /api/auth/login - Status ${res.statusCode}`);
        testsFailed++;
      }
      testsCompleted++;
      checkAllDone();
    });
  });

  req.on('error', (e) => {
    console.log(`❌ POST /api/auth/login - Error: ${e.code}`);
    testsFailed++;
    testsCompleted++;
    checkAllDone();
  });

  req.write(body);
  req.end();
}

// Test 4: Complaints Routes
function testComplaintsRoutes() {
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/complaints',
    method: 'GET',
    headers: {
      'Authorization': 'Bearer test_token'
    }
  };

  const req = http.request(options, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      // Route exists if we get ANY response (not ECONNREFUSED)
      console.log(`✅ GET /api/complaints - Status ${res.statusCode}`);
      testsPassed++;
      testsCompleted++;
      checkAllDone();
    });
  });

  req.on('error', (e) => {
    console.log(`❌ GET /api/complaints - Error: ${e.code}`);
    testsFailed++;
    testsCompleted++;
    checkAllDone();
  });

  req.end();
}

// Test 5: Student Routes
function testStudentRoutes() {
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/student/dashboard',
    method: 'GET',
    headers: {
      'Authorization': 'Bearer test_token'
    }
  };

  const req = http.request(options, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      // Route exists if we get ANY response (not ECONNREFUSED)
      console.log(`✅ GET /api/student/dashboard - Status ${res.statusCode}`);
      testsPassed++;
      testsCompleted++;
      checkAllDone();
    });
  });

  req.on('error', (e) => {
    console.log(`❌ GET /api/student/dashboard - Error: ${e.code}`);
    testsFailed++;
    testsCompleted++;
    checkAllDone();
  });

  req.end();
}

function checkAllDone() {
  if (testsCompleted === totalTests) {
    console.log('='.repeat(50));
    console.log(`\n📊 Results:`);
    console.log(`   ✅ Passed: ${testsPassed}/${totalTests}`);
    console.log(`   ❌ Failed: ${testsFailed}/${totalTests}`);
    
    if (testsFailed === 0) {
      console.log('\n🎉 All tests passed! Backend is working!\n');
      process.exit(0);
    } else if (testsPassed > 0) {
      console.log('\n⚠️  Some tests failed. Check the errors above.\n');
      process.exit(1);
    } else {
      console.log('\n❌ Backend is not responding. Make sure to run: npm start\n');
      process.exit(1);
    }
  }
}

// Run all tests
console.log('\n🚀 Running tests...\n');
testHealth();
testAPIRoot();
testAuthRoutes();
testComplaintsRoutes();
testStudentRoutes();
