const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'AIChatbotModal.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Update quickPrompts
const newQuickPrompts = `  const quickPrompts = [
    { text: "How do I start a mock interview?", icon: "lightbulb", iconClass: "text-yellow-400" },
    { text: "What domains are supported?", icon: "view_in_ar", iconClass: "text-white" },
    { text: "How is my average score calculated?", icon: "show_chart", iconClass: "text-white" },
    { text: "Give me tips for technical interviews", icon: "settings", iconClass: "text-white" }
  ];`;

content = content.replace(
  /const quickPrompts = \[\s*"How do I start a mock interview\?",\s*"What domains are supported\?",\s*"How is my average score calculated\?",\s*"Give me tips for technical interviews"\s*\];/,
  newQuickPrompts
);

// 2. Update Header Gradient
content = content.replace(
  'className="bg-gradient-to-r from-blue-950/80 via-[#160b38] to-indigo-950/80 border-b border-blue-500/20 px-5 py-4 flex items-center justify-between"',
  'className="bg-gradient-to-r from-[#1E3A5F] to-[#1565C0] border-b border-blue-500/20 px-5 py-4 flex items-center justify-between"'
);

// 3. Update GEMINI AI Badge
content = content.replace(
  'className="px-2 py-0.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-[10px] font-bold uppercase tracking-wider"',
  'className="px-2 py-0.5 rounded-full bg-[#283593] text-white text-[10px] font-bold uppercase tracking-wider"'
);

// 4. Update Message Bubble
content = content.replace(
  /m\.sender === 'user'\s*\?\s*'bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-tr-xs shadow-md shadow-blue-900\/30 font-medium'\s*:\s*'bg-blue-950\/40 border border-blue-500\/25 text-gray-200 rounded-tl-xs backdrop-blur-md shadow-sm'/g,
  "m.sender === 'user'\n                    ? 'bg-[#1E88E5] text-white rounded-tr-xs shadow-md shadow-blue-900/30 font-medium'\n                    : 'bg-[#1E88E5] text-white rounded-tl-xs backdrop-blur-md shadow-sm'"
);

// Update assistant text color in the message bubble from text-gray-200 to text-white just in case it was explicitly set elsewhere. Wait, the above regex handled it.

// 5. Update Suggested Question Buttons Mapping
const oldQuickPromptsMap = /\{quickPrompts\.map\(\(prompt, idx\) => \([\s\S]*?onClick=\{\(\) => handleSend\(prompt\)\}[\s\S]*?className="w-full text-left px-3 py-1\.5 rounded-xl bg-blue-950\/60 border border-blue-500\/25 text-blue-200 hover:text-white hover:bg-blue-600\/80 hover:border-blue-400 text-xs font-medium transition-all duration-200 cursor-pointer flex items-center justify-between group active:scale-\[0\.99\]"[\s\S]*?<span className="flex items-center gap-2">[\s\S]*?<span className="text-xs">💡<\/span>[\s\S]*?<span className="truncate">\{prompt\}<\/span>[\s\S]*?<\/span>[\s\S]*?<span className="material-symbols-outlined text-\[14px\] text-blue-400\/60 group-hover:text-white group-hover:translate-x-1 transition-all flex-shrink-0">arrow_forward<\/span>[\s\S]*?<\/button>[\s\S]*?\)\}/;

const newQuickPromptsMap = `{quickPrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(prompt.text)}
            className="w-full text-left px-3 py-2 rounded-xl bg-[#3F51B5] border border-blue-500/25 text-white hover:bg-blue-600/80 hover:border-blue-400 text-xs font-medium transition-all duration-200 cursor-pointer flex items-center justify-between group active:scale-[0.99]"
          >
            <span className="flex items-center gap-2">
              <span className={\`material-symbols-outlined text-[16px] \${prompt.iconClass}\`}>{prompt.icon}</span>
              <span className="truncate text-white">{prompt.text}</span>
            </span>
            <span className="material-symbols-outlined text-[14px] text-white group-hover:translate-x-1 transition-all flex-shrink-0">arrow_forward</span>
          </button>
        ))}`;

content = content.replace(oldQuickPromptsMap, newQuickPromptsMap);

// 6. Update Send Button
const oldSendBtn = /<button\s*type="submit"\s*disabled=\{!inputText\.trim\(\) \|\| isTyping\}\s*className="px-4 py-2\.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold rounded-xl shadow-md shadow-blue-900\/40 flex items-center gap-1\.5 transition-all cursor-pointer active:scale-95 flex-shrink-0"\s*>\s*<span>Send<\/span>\s*<span className="material-symbols-outlined text-sm">send<\/span>\s*<\/button>/;

const newSendBtn = `<button
          type="submit"
          disabled={!inputText.trim() || isTyping}
          className="w-10 h-10 bg-[#00B0FF] hover:bg-blue-400 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-full flex items-center justify-center transition-all cursor-pointer active:scale-95 flex-shrink-0"
        >
          <span className="material-symbols-outlined text-lg">send</span>
        </button>`;

content = content.replace(oldSendBtn, newSendBtn);

// Verify changes
fs.writeFileSync(filePath, content, 'utf8');
console.log('AIChatbotModal.jsx updated.');
