const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, 'src', 'components');
const files = fs.readdirSync(componentsDir).filter(f => f.endsWith('.jsx'));

for (const file of files) {
  const filePath = path.join(componentsDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  // Fix logout button in dropdown
  content = content.replace(
    /className="w-full flex items-center gap-3 px-4 py-3 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950\/40 transition-colors duration-200 rounded-lg active:scale-\[0\.98\] text-left cursor-pointer font-bold"/g,
    'className="w-full flex items-center gap-3 px-4 py-3 text-[#E04F5F] hover:bg-deep-navy-hover transition-colors duration-200 rounded-lg active:scale-[0.98] text-left cursor-pointer font-bold"'
  );

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Fixed logout in ${file}`);
  }
}
