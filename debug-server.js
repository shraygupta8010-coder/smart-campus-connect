const express = require('express');
require('dotenv').config();

// Immediate test to see if this runs
console.log('1. Module loading');

// Simulate what db.js does
async function testAsync() {
  console.log('2. Async function starting');
  return new Promise(resolve => {
    setTimeout(() => {
      console.log('3. Async function finishing');
      resolve();
    }, 100);
  });
}

// Fire it but don't await
testAsync().catch(err => console.error('Async error:', err));

const app = express();

// Simple route
app.get('/health', (req, res) => {
  res.json({ ok: true });
});

const PORT = 5000;
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log('4. Server listening on port', PORT);
  
  // Keep alive
  setInterval(() => {
    //console.log('5. Tick');
  }, 5000);
});

server.on('error', (err) => {
  console.error('Server error:', err);
  process.exit(1);
});

console.log('6. Script end');
