// Client test script
const http = require('http');

const options = {
  hostname: '127.0.0.1',
  port: 8888,
  path: '/',
  method: 'GET',
  timeout: 5000
};

console.log('Making request to http://127.0.0.1:8888/');

const req = http.request(options, (res) => {
  console.log(`Response statusCode: ${res.statusCode}`);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('Response body:', data);
    process.exit(0);
  });
});

req.on('error', (error) => {
  console.error('Request error:', error.message);
  process.exit(1);
});

req.on('timeout', () => {
  console.error('Request timeout');
  req.destroy();
  process.exit(1);
});

req.end();
