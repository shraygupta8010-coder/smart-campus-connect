const http = require('http');

function makeRequest(path, method = 'GET', body = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          body: data
        });
      });
    });

    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function test() {
  console.log('Testing API endpoints...\n');

  try {
    console.log('1. GET /health');
    let res = await makeRequest('/health');
    console.log(`Status: ${res.status}\n${res.body}\n`);

    console.log('2. GET /api');
    res = await makeRequest('/api');
    console.log(`Status: ${res.status}\n${res.body}\n`);

    console.log('3. POST /api/auth/login');
    res = await makeRequest('/api/auth/login', 'POST', { 
      email: 'student1@dronacharya.edu',
      password: 'password123'
    });
    console.log(`Status: ${res.status}\n${res.body}\n`);

    console.log('4. GET /api/complaints');
    res = await makeRequest('/api/complaints');
    console.log(`Status: ${res.status}\n${res.body}\n`);

  } catch (error) {
    console.error('Error:', error.message);
  }

  process.exit(0);
}

test();
