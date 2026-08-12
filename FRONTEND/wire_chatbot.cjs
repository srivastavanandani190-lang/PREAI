const fs = require('fs');
const path = require('path');

const appPath = path.join(__dirname, 'src', 'App.jsx');
let content = fs.readFileSync(appPath, 'utf8');

if (!content.includes('AIChatbotModal')) {
  // Add import
  content = content.replace(
    "import { Footer } from './components/Footer.jsx';",
    "import { Footer } from './components/Footer.jsx';\nimport { AIChatbotModal } from './components/AIChatbotModal.jsx';"
  );
  
  // Add state and effect inside App
  const hookLogic = `  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    const handleOpenChat = () => setIsChatOpen(true);
    window.addEventListener('open-ai-chat', handleOpenChat);
    return () => window.removeEventListener('open-ai-chat', handleOpenChat);
  }, []);`;
  
  content = content.replace(
    'const hydrateProfile = useProfileStore(state => state.hydrateProfile);',
    `${hookLogic}\n\n  const hydrateProfile = useProfileStore(state => state.hydrateProfile);`
  );
  
  // Add component render
  content = content.replace(
    '<Footer />',
    '<Footer />\n        <AIChatbotModal isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />'
  );
  
  fs.writeFileSync(appPath, content, 'utf8');
  console.log('App.jsx updated with AIChatbotModal');
} else {
  console.log('App.jsx already has AIChatbotModal');
}
