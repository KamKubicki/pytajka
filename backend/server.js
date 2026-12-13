const http = require('http');
const path = require('path');
const fs = require('fs');
const express = require('express');
const app = require('./app');
const initializeSocket = require('./socket');
const routes = require('./routes');
const { getLocalIP } = require('./utils');

app.use('/api', routes);

// --- Production static assets -------------------------------------------------
// When this container is built from the repo's Dockerfile, frontend-tv's build output
// lands in public-tv/ (served at the root) and frontend-mobile's lands in public-mobile/
// (served under /m, matching its Vite `base: '/m/'` production config). In local dev
// these directories simply don't exist, express.static/sendFile calls `next()` instead
// of erroring, and the 3-separate-dev-server workflow (`npm run dev`) is untouched.
const PUBLIC_TV_DIR = path.join(__dirname, 'public-tv');
const PUBLIC_MOBILE_DIR = path.join(__dirname, 'public-mobile');

const serveSpaIndex = (dir) => (req, res, next) => {
  const indexPath = path.join(dir, 'index.html');
  if (!fs.existsSync(indexPath)) return next();
  res.sendFile(indexPath);
};

app.use('/m', express.static(PUBLIC_MOBILE_DIR));
app.use(express.static(PUBLIC_TV_DIR));

// SPA fallbacks so client-side routes (e.g. /m/join/:sessionId) survive a refresh.
// Only kicks in for GET requests that didn't match an API route, socket.io, or a static file.
app.get('/m/*', serveSpaIndex(PUBLIC_MOBILE_DIR));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api') || req.path.startsWith('/socket.io')) return next();
  return serveSpaIndex(PUBLIC_TV_DIR)(req, res, next);
});

const server = http.createServer(app);
initializeSocket(server);

const PORT = process.env.PORT || 3001;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`🌐 HTTP Server running on port ${PORT}`);
  console.log(`Local: http://localhost:${PORT}`);
  console.log(`Network: http://${getLocalIP()}:${PORT}`);
  console.log(`📱 For selfie on iPhone: use Chrome instead of Safari`);
});

// 🛡️ Don't let a single bad timer/handler kill the server mid-party
process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught exception:', error);
});
process.on('unhandledRejection', (reason) => {
  console.error('❌ Unhandled rejection:', reason);
});