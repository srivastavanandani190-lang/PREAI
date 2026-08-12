const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'Profile.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Remove userProfile state initialization
content = content.replace(/const \[userProfile, setUserProfile\] = useState\(\(\) => \{[\s\S]*?\}\);/, "");

// 2. Replace userProfile occurrences
content = content.replace(/userProfile\.avatarUrl/g, "profile.avatarUrl");
content = content.replace(/\{userProfile\.firstName\} \{userProfile\.lastName\}/g, "{profile.fullName}");
content = content.replace(/userProfile\.email/g, "profile.email");

// 3. Remove prepai-user-profile-update event listeners and dispatchers
content = content.replace(/window\.addEventListener\('prepai-user-profile-update', handleProfileUpdate\);/g, "");
content = content.replace(/window\.removeEventListener\('prepai-user-profile-update', handleProfileUpdate\);/g, "");
content = content.replace(/const handleProfileUpdate = \(e\) => \{[\s\S]*?setUserProfile\(e\.detail\);\s*\};\s*/g, "");

content = content.replace(/window\.dispatchEvent\(new CustomEvent\('prepai-user-profile-update', \{[\s\S]*?\}\)\);/g, "");

// 4. Remove leftover setUserProfile calls
content = content.replace(/setUserProfile\(\{[\s\S]*?\}\);/g, "");
content = content.replace(/setUserProfile\([\s\S]*?\);/g, "");

fs.writeFileSync(filePath, content, 'utf8');
console.log('Profile.jsx cleaned up userProfile state and events.');
