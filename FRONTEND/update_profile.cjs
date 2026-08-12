const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'Profile.jsx');
let content = fs.readFileSync(filePath, 'utf8');

if (!content.includes('useProfileStore')) {
  content = content.replace(
    "import { Link, useNavigate } from 'react-router-dom';", 
    "import { Link, useNavigate } from 'react-router-dom';\nimport { useProfileStore } from '../store/useProfileStore.js';"
  );
}

// 1. Inject store hooks
content = content.replace(
  "const [saveBanner, setSaveBanner] = useState('');",
  "const [saveBanner, setSaveBanner] = useState('');\n  const profile = useProfileStore(state => state.profile);\n  const updateProfile = useProfileStore(state => state.updateProfile);"
);

// 2. Replace handleAvatarUpload logic
content = content.replace(
  /setUserProfile\(prev => \(\{ \.\.\.prev, avatarUrl: newAvatarUrl \}\)\);\s*localStorage\.setItem\('prepai_user_avatar', newAvatarUrl\);\s*window\.dispatchEvent\(new CustomEvent\('prepai-user-profile-update', \{[\s\S]*?\}\)\);/,
  "setUserProfile(prev => ({ ...prev, avatarUrl: newAvatarUrl }));\n        updateProfile({ avatarUrl: newAvatarUrl });"
);

// 3. Replace state initializations
const replacements = [
  { field: 'targetRole', state: 'setTargetRole' },
  { field: 'email', state: 'setEmail' },
  { field: 'phone', state: 'setPhone' },
  { field: 'city', state: 'setCity' },
  { field: 'stateName', state: 'setStateName', regex: /const \[stateName, setStateName\] = useState\(\(\) => \{[\s\S]*?\}\);/ },
  { field: 'pincode', state: 'setPincode' },
  { field: 'country', state: 'setCountry' },
  { field: 'age', state: 'setAge' },
  { field: 'sex', state: 'setSex' },
  { field: 'linkedin', state: 'setLinkedin' },
  { field: 'github', state: 'setGithub' },
  { field: 'leetcode', state: 'setLeetcode' },
  { field: 'gfg', state: 'setGfg' },
  { field: 'summary', state: 'setSummary' }
];

content = content.replace(/const \[fullName, setFullName\] = useState\(\(\) => \{[\s\S]*?\}\);/, "const [fullName, setFullName] = useState(profile.fullName);");

replacements.forEach(r => {
  const regex = r.regex || new RegExp(`const \\\[${r.field}, ${r.state}\\\] = useState\\\(\\\(\\\) => \\\{[\\s\\S]*?\\\}\\\);`);
  content = content.replace(regex, `const [${r.field}, ${r.state}] = useState(profile.${r.field});`);
});

// Remove location since it's not in the new profile structure (or keep it if it's there)
content = content.replace(/const \[location, setLocation\] = useState\(\(\) => \{[\s\S]*?\}\);/, "const [location, setLocation] = useState(profile.city + ', ' + profile.stateName);");

// Add useEffect to sync state when profile updates
content = content.replace(
  "const handleAvatarUpload = (e) => {",
  `useEffect(() => {
    setFullName(profile.fullName || '');
    setTargetRole(profile.targetRole || '');
    setEmail(profile.email || '');
    setPhone(profile.phone || '');
    setCity(profile.city || '');
    setStateName(profile.stateName || '');
    setPincode(profile.pincode || '');
    setCountry(profile.country || '');
    setAge(profile.age || '');
    setSex(profile.sex || '');
    setLinkedin(profile.linkedin || '');
    setGithub(profile.github || '');
    setLeetcode(profile.leetcode || '');
    setGfg(profile.gfg || '');
    setSummary(profile.summary || '');
  }, [profile]);\n\n  const handleAvatarUpload = (e) => {`
);

// 4. Replace handleSaveProfile logic
// In Profile.jsx, handleSaveProfile saves everything to localStorage.
content = content.replace(/const handleSaveProfile = \(e\) => \{[\s\S]*?e\.preventDefault\(\);([\s\S]*?)setSaveBanner\('Profile updated successfully!'\);/g, `const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      await updateProfile({
        fullName, targetRole, email, phone, city, stateName, pincode, country,
        age, sex, linkedin, github, leetcode, gfg, summary
      });
      setSaveBanner('Profile updated successfully!');
    } catch (err) {
      setSaveBanner('Failed to save profile: ' + err.message);
    }
`);

// Clean up remaining localStorage in handleSaveProfile since regex might not catch it if it changed slightly.
// The regex above assumes standard block up to setSaveBanner. Let's make it more robust.

fs.writeFileSync(filePath, content, 'utf8');
console.log('Profile.jsx partially updated. Will use manual replace for handleSaveProfile if needed.');
