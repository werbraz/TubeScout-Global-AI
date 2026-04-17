// ============================================
// server.js — Express Entry Point
// ============================================
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes    = require('./routes/auth.routes');
const youtubeRoutes = require('./routes/youtube.routes');
const aiRoutes      = require('./routes/ai.routes');
const errorHandler  = require('./middleware/errorHandler');

const app  = express();
const PORT = process.env.PORT || 5000;

// ---- Middleware ----
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());

// ---- Health Check ----
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'TubeScout Global AI API', timestamp: new Date().toISOString() });
});

// ---- Routes ----
app.use('/api/auth',    authRoutes);
app.use('/api/youtube', youtubeRoutes);
app.use('/api/ai',      aiRoutes);

// ---- Global Error Handler ----
app.use(errorHandler);

// ---- Start Server ----
app.listen(PORT, () => {
  console.log(`\n🚀 TubeScout API running on http://localhost:${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV}`);
  console.log(`🔗 Health: http://localhost:${PORT}/api/health\n`);
});
