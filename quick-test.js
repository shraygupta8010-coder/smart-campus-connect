const http = require('http');

const endpoints = [
  { path: '/health', method: 'GET', name: '1. Health' },
  { path: '/api', method: 'GET', name: '2. API Docs' },
  { path: '/api/auth/login', method: 'POST', name: '3. Login' },
  { path: '/api/complaints', method: 'GET', name: '4. Complaints' },
  { path: '/api/student/dashboard', method: 'GET', name: '5. Student Dashboard' }
];

let completed = 0;

function test(endpoint) {
  return new Promise((resolve) => {
    const req = http.request({
      hostname: 'localhost',
      port: 8888,
      path: endpoint.path,
      method: endpoint.method,
      headers: { 'Content-Type': 'application/json' }
    }, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        console.log(`✅ ${endpoint.name}: ${res.statusCode}`);
        if (data.includes('Route not found')) {
          console.log(`   ⚠️  Response indicates: Route not found`);
        }
        resolve();
      });
    });

    req.setTimeout(3000, () => {
      req.destroy();
      console.log(`❌ ${endpoint.name}: Timeout`);
      resolve();
    });

    req.on('error', (e) => {
      console.log(`❌ ${endpoint.name}: ${e.code || e.message}`);
      resolve();
    });

    if (endpoint.method === 'POST') {
      req.write('{}');
    }
    req.end();
  });
}

(async () => {
  console.log('Testing API Endpoints on http://localhost:8888\n');
  for (const endpoint of endpoints) {
    await test(endpoint);
    await new Promise(r => setTimeout(r, 100));
  }
  console.log('\nDone!');
  process.exit(0);
})();
