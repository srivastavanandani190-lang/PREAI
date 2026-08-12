const fs = require('fs');
const path = require('path');

// 1. Update Home.jsx
const homePath = path.join(__dirname, 'src', 'components', 'Home.jsx');
let homeStr = fs.readFileSync(homePath, 'utf8');

// Replace bg image import
homeStr = homeStr.replace('import bgimage from "./bg.jpg";', 'import bgimage from "./robot_hero.png";');

// Replace purple headline with cyan/blue gradient
homeStr = homeStr.replace(
  '<span className="text-[#cba6f7]">Master your engineering placements.</span>',
  '<span className="bg-gradient-to-r from-[#00B0FF] to-[#1E88E5] text-transparent bg-clip-text">Master your engineering placements.</span>'
);

// Replace button colors
homeStr = homeStr.replace(
  'bg-[#004F98] border border-blue-500/50 text-white px-8 py-3.5 rounded-full font-bold text-lg hover:bg-[#2d1255] transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]',
  'bg-[#192D5A] border border-blue-500/50 text-white px-8 py-3.5 rounded-full font-bold text-lg hover:bg-[#132244] transition-all shadow-[0_0_20px_rgba(25,45,90,0.3)] hover:shadow-[0_0_30px_rgba(25,45,90,0.5)]'
);

// Update background to #0B1120
homeStr = homeStr.replace(
  /className="min-h-screen bg-\[#050505\]/g,
  'className="min-h-screen bg-[#0B1120]'
);

fs.writeFileSync(homePath, homeStr);
console.log('Home.jsx updated.');

// 2. Update Setting.jsx
const settingPath = path.join(__dirname, 'src', 'components', 'Setting.jsx');
let settingStr = fs.readFileSync(settingPath, 'utf8');

if (!settingStr.includes('useProfileStore')) {
  settingStr = settingStr.replace("import screenLogo from './screen.png';", "import screenLogo from './screen.png';\nimport { useProfileStore } from '../store/useProfileStore.js';");
}
settingStr = settingStr.replace(/const DEFAULT_AVATAR = "[^"]+";\n/g, '');
settingStr = settingStr.replace(/const \[avatarUrl, setAvatarUrl\] = useState\(\(\) => \{[\s\S]*?\}\);\n/g, '');
settingStr = settingStr.replace(/const \[firstName, setFirstName\] = useState/g, "const profile = useProfileStore(state => state.profile);\n  const updateProfile = useProfileStore(state => state.updateProfile);\n\n  const [firstName, setFirstName] = useState");
settingStr = settingStr.replace(/avatarUrl: e\.detail\.avatarUrl/g, 'avatarUrl: e.detail.avatarUrl // removed');
settingStr = settingStr.replace(/setAvatarUrl\(e\.detail\.avatarUrl\);/g, 'updateProfile({ avatarUrl: e.detail.avatarUrl });');
settingStr = settingStr.replace(/setAvatarUrl\(reader\.result\);/g, 'updateProfile({ avatarUrl: reader.result });');
settingStr = settingStr.replace(/localStorage\.setItem\('prepai_user_avatar', avatarUrl\);/g, '');
settingStr = settingStr.replace(/src={avatarUrl}/g, 'src={profile.avatarUrl}');
settingStr = settingStr.replace(/avatarUrl,/g, 'avatarUrl: profile.avatarUrl,');
fs.writeFileSync(settingPath, settingStr);
console.log('Setting.jsx updated.');

// 3. Update History.jsx
const historyPath = path.join(__dirname, 'src', 'components', 'History.jsx');
let historyStr = fs.readFileSync(historyPath, 'utf8');

if (!historyStr.includes('useProfileStore')) {
  historyStr = historyStr.replace("import screenLogo from './screen.png';", "import screenLogo from './screen.png';\nimport { useProfileStore } from '../store/useProfileStore.js';");
}
historyStr = historyStr.replace(/const DEFAULT_AVATAR = "[^"]+";\n/g, '');
historyStr = historyStr.replace(/const \[userAvatar, setUserAvatar\] = useState\(\(\) => \{[\s\S]*?\}\);\n/g, 'const profile = useProfileStore(state => state.profile);\n');
historyStr = historyStr.replace(/setUserAvatar\(e\.detail\.avatarUrl\);/g, '');
historyStr = historyStr.replace(/src={userAvatar}/g, 'src={profile.avatarUrl}');
fs.writeFileSync(historyPath, historyStr);
console.log('History.jsx updated.');

// 4. Update Mockinterview.jsx
const mockPath = path.join(__dirname, 'src', 'components', 'Mockinterview.jsx');
let mockStr = fs.readFileSync(mockPath, 'utf8');

if (!mockStr.includes('useProfileStore')) {
  mockStr = mockStr.replace("import screenLogo from './screen.png';", "import screenLogo from './screen.png';\nimport { useProfileStore } from '../store/useProfileStore.js';");
}
mockStr = mockStr.replace(/const DEFAULT_AVATAR = "[^"]+";\n/g, '');
mockStr = mockStr.replace(/const \[userAvatar, setUserAvatar\] = useState\(\(\) => \{[\s\S]*?\}\);\n/g, 'const profile = useProfileStore(state => state.profile);\n');
mockStr = mockStr.replace(/setUserAvatar\(e\.detail\.avatarUrl\);/g, '');
mockStr = mockStr.replace(/src={userAvatar}/g, 'src={profile.avatarUrl}');
fs.writeFileSync(mockPath, mockStr);
console.log('Mockinterview.jsx updated.');
