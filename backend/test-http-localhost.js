const http = require('http');

console.log('Testing HTTP connection to localhost:6000 ...');
const options = {
  hostname: 'localhost',
  port: 6000,
  path: '/test',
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

console.log('Sending request...');
req.end();
