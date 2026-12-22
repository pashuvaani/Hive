import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { connectDB, isDbConnected } from './services/db.js';
import registrationRoutes from './routes/registrationRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from server directory first, fallback to parent
dotenv.config({ path: path.join(__dirname, '.env') });
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logger
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString().substring(11, 19)}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${duration}ms)`);
  });
  next();
});

// Root route
app.get('/', (req, res) => {
  res.json({
    name: 'HIVE 2K27 Hackathon Backend API',
    status: 'online',
    version: '1.0.0',
    institution: 'GADVASU, Ludhiana × PashuVaani Tech Pvt. Ltd.',
    database: {
      provider: 'MongoDB',
      connected: isDbConnected()
    },
    adminEmail: 'hivethehackathon@gmail.com',
    endpoints: {
      register: 'POST /api/register',
      allRegistrations: 'GET /api/registrations',
      singleRegistration: 'GET /api/registrations/:ticketId',
      webhook: 'POST /api/webhook/google-form',
      health: 'GET /api/health'
    }
  });
});

// API Routes
app.use('/api', registrationRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: `Route not found: ${req.method} ${req.url}`
  });
});

// Error handling middleware
app.use((err, req, res, _next) => {
  console.error('🔥 [Unhandled Error]:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message: err.message
  });
});

// Start Server and connect to MongoDB
async function startServer() {
  await connectDB();

  app.listen(PORT, () => {
    console.log('\n=============================================================');
    console.log('🐝 HIVE 2K27 BACKEND SERVER RUNNING');
    console.log('=============================================================');
    console.log(`🚀 Server Address:       http://localhost:${PORT}`);
    console.log(`📋 Registration API:     http://localhost:${PORT}/api/register`);
    console.log(`🩺 Health Check:         http://localhost:${PORT}/api/health`);
    console.log(`📧 Target Admin Email:   hivethehackathon@gmail.com`);
    console.log(`🗄️ MongoDB URI:          ${process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/hive_hackathon'}`);
    console.log('=============================================================\n');
  });
}

startServer();

export default app;
