const fs = require('fs');

let c = fs.readFileSync('src/components/Setting.jsx', 'utf8');

// I am going to replace the code from line 19 to 21 with the missing state declarations.
c = c.replace(
  `  const updateProfile = useProfileStore(state => state.updateProfile);

  const [leetcode, setLeetcode] = useState(() => {`,
  `  const updateProfile = useProfileStore(state => state.updateProfile);

  const [firstName, setFirstName] = useState(() => {
    try { return localStorage.getItem('prepai_user_firstName') || 'Alex'; } catch { return 'Alex'; }
  });

  const [lastName, setLastName] = useState(() => {
    try { return localStorage.getItem('prepai_user_lastName') || 'Johnson'; } catch { return 'Johnson'; }
  });

  const [email, setEmail] = useState(() => {
    try { return localStorage.getItem('prepai_user_email') || 'alex.johnson@example.com'; } catch { return 'alex.johnson@example.com'; }
  });

  // Professional & Coding Platform Profiles State
  const [linkedin, setLinkedin] = useState(() => {
    try { return localStorage.getItem('prepai_user_linkedin') || 'https://linkedin.com/in/alexmorgan'; } catch { return 'https://linkedin.com/in/alexmorgan'; }
  });

  const [github, setGithub] = useState(() => {
    try { return localStorage.getItem('prepai_user_github') || 'https://github.com/alexmorgan'; } catch { return 'https://github.com/alexmorgan'; }
  });

  const [leetcode, setLeetcode] = useState(() => {`
);

fs.writeFileSync('src/components/Setting.jsx', c);
console.log('Fixed missing states in Setting.jsx');
