const http = require('http');

console.log('Test 1: Testing HTTP connection to port 6000...');
const options = {
  hostname: '127.0.0.1',
  port: 6000,
  path: '/health',
  method: 'GET',
  timeout: 3000
};

const req = http.request(options, (res) => {
  console.log(`Response: ${res.statusCode}`);
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('Data:', data);
    process.exit(0);
  });
});

req.on('error', (err) => {
  console.error('Error:', err.message);
  process.exit(1);
});

req.on('timeout', () => {
  console.error('Timeout!');
  process.exit(1);
});

console.log('Sending request...');
req.end();
