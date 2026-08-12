import { useState, useEffect } from 'react'
import './App.css'
import {DashboardPage} from './pages/DashboardPage.jsx'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LoginPage } from './pages/LoginPage.jsx';
import { LiveinterviewPage } from './pages/LiveinterviewPage.jsx';
import { HistoryPage } from './pages/HistoryPage.jsx';
import { MockinterviewPage } from './pages/MockinterviewPage.jsx';
import { SettingPage } from './pages/SettingPage.jsx';
import { ProfilePage} from './pages/ProfilePage.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { ProtectedRoute } from './components/ProtectedRoute.jsx';
import { Footer } from './components/Footer.jsx';
import { AIChatbotModal } from './components/AIChatbotModal.jsx';
import { TopNavBar } from './components/TopNavBar.jsx';
import { useProfileStore } from './store/useProfileStore.js';

// Layout component to render the common TopNavBar for authenticated pages
const AuthenticatedLayout = ({ children }) => (
  <ProtectedRoute>
    <TopNavBar />
    {children}
  </ProtectedRoute>
);

function App() {
    const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    const handleOpenChat = () => setIsChatOpen(true);
    window.addEventListener('open-ai-chat', handleOpenChat);
    return () => window.removeEventListener('open-ai-chat', handleOpenChat);
  }, []);

  const hydrateProfile = useProfileStore(state => state.hydrateProfile);
  
  useEffect(() => {
    if (localStorage.getItem('prepai_token')) {
      hydrateProfile();
    }
  }, [hydrateProfile]);

  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            
            {/* Protected Application Routes */}
            <Route path="/dashboard" element={<AuthenticatedLayout><DashboardPage /></AuthenticatedLayout>} />
            <Route path="/liveinterview" element={<AuthenticatedLayout><LiveinterviewPage /></AuthenticatedLayout>} />
            <Route path="/history" element={<AuthenticatedLayout><HistoryPage /></AuthenticatedLayout>} />
            <Route path="/mockinterview" element={<AuthenticatedLayout><MockinterviewPage /></AuthenticatedLayout>} />
            <Route path="/interview/setup" element={<AuthenticatedLayout><MockinterviewPage /></AuthenticatedLayout>} />
            <Route path="/setting" element={<AuthenticatedLayout><SettingPage /></AuthenticatedLayout>} />
            <Route path="/profile" element={<AuthenticatedLayout><ProfilePage /></AuthenticatedLayout>} />
          </Routes>
        </div>
        <Footer />
        <AIChatbotModal isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      </div>
    </BrowserRouter>
  );
}
export default App
