const fs = require('fs');

const filePath = 'c:/Users/sriva/OneDrive/Desktop/PREAI/FRONTEND/src/components/Dashboard.jsx';
let content = fs.readFileSync(filePath, 'utf8');

// 1. Logo text
content = content.replace(/text-sky-500 dark:text-sky-400 font-extrabold/g, 'text-blue-600 dark:text-blue-500 font-extrabold');

// 2. Start Interview button
content = content.replace(/className="bg-\[#004F98\] text-white px-6 py-2\.5 rounded-full font-label-md text-label-md hover:bg-slate-800/g, 'className="bg-[#111524] text-white px-6 py-2.5 rounded-full font-label-md text-label-md hover:bg-slate-900');

// 3. AI Focus Areas headings and icons
content = content.replace(/text-sky-700/g, 'text-blue-600');
content = content.replace(/text-sky-600/g, 'text-blue-600');
content = content.replace(/bg-sky-50\/50/g, 'bg-[#e6f0fa]');
content = content.replace(/border-t-4 border-sky-500/g, 'border-t-4 border-blue-600');
content = content.replace(/border-sky-100 hover:border-sky-300/g, 'border-blue-100 hover:border-blue-300');
content = content.replace(/text-sky-500/g, 'text-blue-500'); // other sky-500s like the low priority icon color

// 4. Large dark graph area fill
content = content.replace(/bg-\[#004F98\] border border-\[#004F98\]/g, 'bg-[#111524] border border-[#111524]');

// 5. Weekly data point bubbles
content = content.replace(/fill="#004F98"/g, 'fill="#111524"');

// 6. SE initials bubble
content = content.replace(/w-16 h-16 rounded-full bg-\[#004F98\]/g, 'w-16 h-16 rounded-full bg-[#111524]');

// Just in case, update the profile dropdown as well to maintain the dark navy look
content = content.replace(/profile-dropdown-menu absolute right-0 mt-3 w-64 bg-\[#004F98\]/g, 'profile-dropdown-menu absolute right-0 mt-3 w-64 bg-[#111524]');

fs.writeFileSync(filePath, content, 'utf8');
console.log('Dashboard.jsx updated successfully.');
