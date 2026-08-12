const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'Profile.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// For handleSaveProfile, let's just find the start and end and replace it.
const startStr = "const handleSaveProfile = (e) => {";
const startIndex = content.indexOf(startStr);
if (startIndex !== -1) {
  const endIndex = content.indexOf("setTimeout(() => setSaveBanner(''), 3000);", startIndex);
  if (endIndex !== -1) {
    const endStr = "setTimeout(() => setSaveBanner(''), 3000);\n  };";
    const totalEnd = endIndex + endStr.length;
    
    const newFn = `const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      await updateProfile({
        fullName, targetRole, email, phone, city, stateName, pincode, country,
        age, sex, linkedin, github, leetcode, gfg, summary
      });
      setSaveBanner('Profile updated successfully!');
      setTimeout(() => setSaveBanner(''), 3000);
    } catch (err) {
      setSaveBanner('Failed to save profile: ' + err.message);
      setTimeout(() => setSaveBanner(''), 3000);
    }
  };`;
    
    content = content.substring(0, startIndex) + newFn + content.substring(totalEnd);
  }
}

// In the Profile render, we also need to change the member since, interviews completed, and streak.
content = content.replace(/\{profile\.memberSince \|\| 'Oct 2023'\}/g, '{profile.memberSince}');
content = content.replace(/\{profile\.streakData\?.totalInterviews \|\| 5\}/g, '{profile.streakData?.totalInterviews || 5}');

fs.writeFileSync(filePath, content, 'utf8');
console.log('Profile.jsx handleSaveProfile updated.');
