const http = require('http');
const net = require('net');

console.log('Testing socket binding...');

// Try to bind to port 6000
const server = net.createServer((socket) => {
  console.log('Client connected!');
  socket.write('Hello from server\n');
  socket.end();
});

server.listen(6000, '127.0.0.1', () => {
  console.log('Net server listening on port 6000');
  const addr = server.address();
  console.log('Actual address:', addr);
});

server.on('error', (err) => {
  console.error('Server error:', err);
});

// Try to connect to it after a delay
setTimeout(() => {
  console.log('\nNow trying to connect to port 6000...');
  const client = net.createConnection(6000, '127.0.0.1', () => {
    console.log('Connected successfully!');
    client.end();
  });
  
  client.on('error', (err) => {
    console.error('Connection error:', err.message);
  });

  client.on('end', () => {
    console.log('Connection closed');
    process.exit(0);
  });
}, 1000);
