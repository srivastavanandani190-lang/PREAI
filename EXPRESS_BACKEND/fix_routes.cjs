const fs = require('fs');
let c = fs.readFileSync('routes/profileRoutes.js', 'utf8');

c = c.replace(/protect/g, 'requireAuth');
c = c.replace(/router\.post\('\/', requireAuth, async \(req, res\) => \{[\s\S]*?try \{[\s\S]*?const \{ profileData \} = req\.body;/g, 'router.put(\'/\', requireAuth, async (req, res) => {\n  try {\n    const { profileData } = req.body;');

fs.writeFileSync('routes/profileRoutes.js', c);
console.log('Fixed profileRoutes.js');
