const fs = require('fs');
const path = require('path');

const filesToClean = [
  'Dashboard.jsx',
  'Mockinterview.jsx',
  'History.jsx',
  'Setting.jsx',
  'Profile.jsx'
];

for (const fileName of filesToClean) {
  const filePath = path.join(__dirname, 'src', 'components', fileName);
  if (!fs.existsSync(filePath)) {
    console.log(`File not found: ${filePath}`);
    continue;
  }
  
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Remove the <nav>...</nav> block
  const navStart = content.indexOf('<nav className="fixed top-0 left-0 w-full h-16');
  if (navStart !== -1) {
    const navEndToken = '</nav>';
    let navEnd = content.indexOf(navEndToken, navStart);
    if (navEnd !== -1) {
      navEnd += navEndToken.length;
      content = content.substring(0, navStart) + content.substring(navEnd);
      console.log(`Removed <nav> from ${fileName}`);
    }
  }

  // Remove isDropdownOpen state declaration
  content = content.replace(/const \[isDropdownOpen,\s*setIsDropdownOpen\]\s*=\s*useState\(false\);\n?/g, '');
  
  fs.writeFileSync(filePath, content, 'utf8');
}
console.log('Done cleaning navbars.');
