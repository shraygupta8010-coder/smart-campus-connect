const express = require('express');
const cors = require('cors');
require('express-async-errors'); 
require('dotenv').config();

const app = express();

// 1. GLOBAL MIDDLEWARE
app.use(cors()); 
app.use(express.json()); 

// Custom Logger: See every request hitting your server in the terminal
app.use((req, res, next) => {
    console.log(`📡 [${new Date().toLocaleTimeString()}] ${req.method} ${req.path}`);
    next();
});

// 2. ROUTE REGISTRATION
// Phase 1: Authentication & Profile
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/student', require('./routes/studentRoutes'));

// Phase 2: Campus Engagement
app.use('/api/events', require('./routes/eventRoutes'));
app.use('/api/clubs', require('./routes/clubRoutes'));

// Phase 3: Academic Resources
app.use('/api/documents', require('./routes/documentRoutes'));

// Phase 4: Grievance Redressal
app.use('/api/complaints', require('./routes/complaintRoutes'));

// 3. CORE STATUS ENDPOINTS
app.get('/health', (req, res) => {
    res.status(200).json({ 
        status: 'OK', 
        message: "Smart Campus Connect Backend is Healthy",
        timestamp: new Date().toISOString()
    });
});

app.get('/', (req, res) => {
    res.status(200).json({
        project: "Smart Campus Connect",
        college: "Dronacharya Group of Institutions",
        version: "1.4.0",
        active_modules: ["Auth", "Events", "Clubs", "Vault", "Complaints"]
    });
});

// 4. GLOBAL ERROR HANDLER
// This catches any manual throw errors or database crashes
app.use((err, req, res, next) => {
    console.error('❌ SERVER ERROR:', err.message);
    res.status(err.status || 500).json({
        error: true,
        message: err.message || 'Internal Server Error'
    });
});

// 5. SERVER STARTUP
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════╗
║   Smart Campus Connect Backend Running    ║
║   Phase 4: Full Ecosystem Active ✅       ║
║   Server: http://localhost:${PORT}            ║
╚═══════════════════════════════════════════╝
    `);
});