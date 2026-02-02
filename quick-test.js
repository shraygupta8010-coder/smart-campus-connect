const http = require('http');

console.log('🧪 Testing Smart Campus Connect Backend...');

const options = {
  hostname: 'localhost',
  port: 5000, // <--- UPDATED TO MATCH SERVER
  path: '/health',
  method: 'GET'
};

const req = http.request(options, (res) => {
  console.log(`✅ Connected! Status Code: ${res.statusCode}`);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('📄 Response:', data);
    console.log('\n🎉 SUCCESS: Your backend is working correctly on Port 5000.');
  });
});

req.on('error', (error) => {
  console.error(`❌ ERROR: ${error.message}`);
  console.error('   Hint: Make sure you ran "npm run dev" in another terminal.');
});

req.end();