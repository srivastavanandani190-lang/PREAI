const fs = require('fs');
const path = require('path');

const tailwindPath = path.join(__dirname, 'tailwind.config.js');
let tailwindContent = fs.readFileSync(tailwindPath, 'utf8');

// Add deep-navy to colors if not present
if (!tailwindContent.includes('"deep-navy"')) {
  tailwindContent = tailwindContent.replace(
    'colors: {',
    'colors: {\n        "deep-navy": "#192D5A",\n        "deep-navy-hover": "#132244",'
  );
  fs.writeFileSync(tailwindPath, tailwindContent, 'utf8');
  console.log('tailwind.config.js updated.');
}

const componentsDir = path.join(__dirname, 'src', 'components');
const files = fs.readdirSync(componentsDir).filter(f => f.endsWith('.jsx'));

for (const file of files) {
  const filePath = path.join(componentsDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  // Update Start Interview Button
  // Matches <Link ...>Start Interview</Link> or {t('startInterview')}
  // For standard ones that use bg-primary
  content = content.replace(/className="([^"]*)bg-primary([^"]*)">(\s*(?:Start Interview|\{t\('startInterview'\)\}))/g, (match, p1, p2, p3) => {
    let newClasses = `className="${p1}bg-deep-navy${p2}">`;
    newClasses = newClasses.replace('hover:bg-primary-container', 'hover:bg-deep-navy-hover');
    return `${newClasses}${p3}`;
  });

  // For Dashboard ones that use bg-[#111524]
  content = content.replace(/className="([^"]*)bg-\[#111524\]([^"]*)">(\s*(?:Start Interview|\{t\('startInterview'\)\}))/g, (match, p1, p2, p3) => {
    let newClasses = `className="${p1}bg-deep-navy${p2}">`;
    newClasses = newClasses.replace('hover:bg-slate-900', 'hover:bg-deep-navy-hover');
    return `${newClasses}${p3}`;
  });

  // Update Dropdown Menu Container
  // Some might be bg-[#004F98], some bg-[#111524]
  content = content.replace(/className="profile-dropdown-menu([^"]*)bg-\[#(004F98|111524)\] border border-\[#(004F98|111524)\]([^"]*)"/g, 
    'className="profile-dropdown-menu$1bg-deep-navy border border-deep-navy$3"'
  );

  // Update Dropdown Menu Item Hover States
  // They usually have hover:bg-[#003B73]
  content = content.replace(/hover:bg-\[#003B73\]/g, 'hover:bg-deep-navy-hover');

  // Some items like Logout might have a different hover, or it might be the same.
  // We want to make sure the text for logout is red. The prompt says:
  // "Critical Actions: The 'Logout' text and icon must remain Red (e.g., #E04F5F) for destructive/critical action visibility."
  // Currently Logout uses text-[#E04F5F] or text-rose-600.
  // The hover on logout might be hover:bg-white/10 or something. That's fine to leave if it's not purple.

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${file}`);
  }
}
