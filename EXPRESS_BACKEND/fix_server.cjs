const fs = require('fs');

let c = fs.readFileSync('server.js', 'utf8');

c = c.replace(
  `const corsOptions = {
  res.json({`,
  `const corsOptions = {
  origin: function (origin, callback) {
    callback(null, true);
  },
  credentials: true,
};
app.use(cors(corsOptions));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve recorded candidate audio files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health Check
app.get('/api/health', (req, res) => {
  res.json({`
);

fs.writeFileSync('server.js', c);
console.log('Restored server.js with 10mb limits');
