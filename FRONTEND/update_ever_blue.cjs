const fs = require('fs');
const path = require('path');

function updateTailwind() {
  let t = fs.readFileSync('./tailwind.config.js', 'utf8');
  t = t.replace(/primary: "#111524"/g, 'primary: "#004F98"');
  fs.writeFileSync('./tailwind.config.js', t);
}
updateTailwind();

const walk = (dir) => {
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) walk(file);
    else if (file.endsWith('.jsx')) {
      let c = fs.readFileSync(file, 'utf8');
      
      // Global Hex
      c = c.replace(/#111524/g, '#004F98').replace(/#1e0b3b/g, '#004F98');
      
      // Dropdown styling
      c = c.replace(/bg-white dark:bg-\[#12092b\]/g, 'bg-[#004F98] border-[#004F98]');
      c = c.replace(/text-gray-700 dark:text-slate-100/g, 'text-white');
      c = c.replace(/hover:bg-blue-50 dark:hover:bg-blue-900\/30/g, 'hover:bg-[#003B73]');
      c = c.replace(/text-error hover:bg-error-container/g, 'text-[#E04F5F] hover:bg-white/10');
      
      fs.writeFileSync(file, c);
      console.log('Updated ' + file);
    }
  });
};
walk('./src/components');
