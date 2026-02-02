#!/usr/bin/env node
// Test using native http module with proper timeout and error handling
const http = require('http');

const tests = [
  { method: 'GET', path: '/health', name: '1. GET /health' },
  { method: 'GET', path: '/api', name: '2. GET /api (Documentation)' },
  { method: 'POST', path: '/api/auth/login', name: '3. POST /api/auth/login (no auth)', data: '{}' },
  { method: 'GET', path: '/api/complaints', name: '4. GET /api/complaints (no auth)' },
  { method: 'GET', path: '/api/student/dashboard', name: '5. GET /api/student/dashboard (no auth)' }
];

let completed = 0;

function runTest(test) {
  return new Promise((resolve) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: test.path,
      method: test.method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => {
        data += chunk;
      });
      res.on('end', () => {
        console.log(`\n${test.name}`);
        console.log(`Status: ${res.statusCode}`);
        try {
          console.log(`Response: ${JSON.stringify(JSON.parse(data), null, 2)}`);
        } catch (e) {
          console.log(`Response: ${data}`);
        }
        resolve();
      });
    });

    req.on('error', (error) => {
      console.log(`\n${test.name}`);
      console.log(`ERROR: ${error.code} - ${error.message}`);
      if (error.code === 'ECONNREFUSED') {
        console.log('  (Server may not be running on port 3000)');
      }
      resolve();
    });

    req.setTimeout(3000, () => {
      req.destroy();
      console.log(`\n${test.name}`);
      console.log(`ERROR: Request timeout`);
      resolve();
    });

    if (test.data) {
      req.write(test.data);
    }
    req.end();
  });
}

async function runAllTests() {
  console.log('Testing Smart Campus Connect API on http://localhost:3000\n');
  console.log('=' .repeat(60));

  for (const test of tests) {
    await runTest(test);
  }

  console.log('\n' + '='.repeat(60));
  console.log('\nTests complete!');
  process.exit(0);
}

runAllTests();
