const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'Dashboard.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Add import
if (!content.includes('useProfileStore')) {
  content = content.replace("import { Link, useNavigate } from 'react-router-dom';", "import { Link, useNavigate } from 'react-router-dom';\nimport { useProfileStore } from '../store/useProfileStore.js';");
}

// 2. Inject profile store
content = content.replace(
  "const navigate = useNavigate();",
  "const navigate = useNavigate();\n  const profile = useProfileStore(state => state.profile);"
);

// 3. Remove old userAvatar state
content = content.replace(/const DEFAULT_AVATAR = "[^"]+";\s*const \[userAvatar, setUserAvatar\] = useState\(\(\) => \{[\s\S]*?\}\);\s*/, '');

// 4. Remove prepai-user-profile-update event listener
content = content.replace(/const handleProfileUpdate = \(e\) => \{[\s\S]*?\};\s*/, '');
content = content.replace(/window\.addEventListener\('prepai-user-profile-update', handleProfileUpdate\);\s*/, '');
content = content.replace(/window\.removeEventListener\('prepai-user-profile-update', handleProfileUpdate\);\s*/, '');

// 5. Replace src={userAvatar}
content = content.replace(/src=\{userAvatar\}/g, 'src={profile.avatarUrl}');

// 6. Update Target Profile SE initials and title
content = content.replace(
  /<div className="w-16 h-16 rounded-full bg-\[#111524\] flex items-center justify-center text-white font-headline-lg text-headline-lg shadow-md border border-slate-700">\s*SE\s*<\/div>/,
  `<div className="w-16 h-16 rounded-full bg-[#111524] flex items-center justify-center text-white font-headline-lg text-headline-lg shadow-md border border-slate-700">
                        {profile.fullName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                    </div>`
);

content = content.replace(
  /<p className="font-body-lg text-body-lg text-on-surface font-bold">Senior Backend Engineer<\/p>/,
  '<p className="font-body-lg text-body-lg text-on-surface font-bold">{profile.targetRole}</p>'
);

fs.writeFileSync(filePath, content, 'utf8');
console.log('Dashboard.jsx updated');
