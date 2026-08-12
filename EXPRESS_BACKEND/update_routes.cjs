const fs = require('fs');
const path = require('path');

// 1. Update server.js
const serverPath = path.join(__dirname, 'server.js');
let serverContent = fs.readFileSync(serverPath, 'utf8');

serverContent = serverContent.replace(
  "import authRoutes from './routes/authRoutes.js';",
  "import authRoutes from './routes/authRoutes.js';\nimport profileRoutes from './routes/profileRoutes.js';"
);

serverContent = serverContent.replace(
  "app.use('/api/auth', authRoutes);",
  "app.use('/api/auth', authRoutes);\napp.use('/api/profile', profileRoutes);"
);

fs.writeFileSync(serverPath, serverContent, 'utf8');
console.log('server.js updated');

// 2. Update authRoutes.js
const authPath = path.join(__dirname, 'routes', 'authRoutes.js');
let authContent = fs.readFileSync(authPath, 'utf8');

authContent = authContent.replace(
  `      user: {
        id,
        email: user.email
      }`,
  `      user: {
        id,
        email: user.email,
        profile: user.profile || {}
      }`
);

fs.writeFileSync(authPath, authContent, 'utf8');
console.log('authRoutes.js updated');
