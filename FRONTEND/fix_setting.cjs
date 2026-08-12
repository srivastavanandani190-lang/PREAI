const fs = require('fs');
let c = fs.readFileSync('src/components/Setting.jsx', 'utf8');

c = c.replace(
  /const \[lastName, setLastName\] = useState\(\(\) => \{\n    try \{ return localStorage\.getItem\('prepai_user_lastName'\) \|\| 'Johnson'; \} catch \{ return 'Johnson'; \}\n  \}\);/,
  `const [lastName, setLastName] = useState(() => {
    try { return localStorage.getItem('prepai_user_lastName') || 'Johnson'; } catch { return 'Johnson'; }
  });

  const [email, setEmail] = useState(() => {
    try { return localStorage.getItem('prepai_user_email') || 'alex.johnson@example.com'; } catch { return 'alex.johnson@example.com'; }
  });

  // Professional & Coding Platform Profiles State
  const [linkedin, setLinkedin] = useState(() => {
    try { return localStorage.getItem('prepai_user_linkedin') || 'https://linkedin.com/in/alexmorgan'; } catch { return 'https://linkedin.com/in/alexmorgan'; }
  });`
);

fs.writeFileSync('src/components/Setting.jsx', c);
console.log('Restored email and linkedin states in Setting.jsx');
