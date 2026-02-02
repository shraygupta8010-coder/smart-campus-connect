// Test all endpoints
const http = require('http');

function request(method, path) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: path,
      method: method
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        resolve({ status: res.statusCode, body: data });
      });
    });

    req.on('error', reject);
    req.end();
  });
}

async function test() {
  try {
    console.log('Testing endpoints:\n');

    console.log('1. GET /health');
    let res = await request('GET', '/health');
    console.log(`Status: ${res.status}`);
    console.log(res.body + '\n');

    console.log('2. GET /api');
    res = await request('GET', '/api');
    console.log(`Status: ${res.status}`);
    console.log(res.body + '\n');

    console.log('3. GET /api/auth (should show helpful message)');
    res = await request('GET', '/api/auth');
    console.log(`Status: ${res.status}`);
    console.log(res.body + '\n');

    console.log('4. GET /api/complaints (should show helpful message)');
    res = await request('GET', '/api/complaints');
    console.log(`Status: ${res.status}`);
    console.log(res.body + '\n');

    console.log('5. GET /api/student (should show helpful message)');
    res = await request('GET', '/api/student');
    console.log(`Status: ${res.status}`);
    console.log(res.body + '\n');

  } catch (err) {
    console.error('Error:', err.message);
  }

  process.exit(0);
}

test();
