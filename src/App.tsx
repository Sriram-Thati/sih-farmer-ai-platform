import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { ChatAssistantModal } from './components/ChatAssistantModal';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { AdvisorPage } from './pages/AdvisorPage';
import { CropsPage } from './pages/CropsPage';
import { MarketPage } from './pages/MarketPage';
import { SellingPage } from './pages/SellingPage';
import { ProfitPage } from './pages/ProfitPage';
import { RiskPage } from './pages/RiskPage';
import { WeatherPage } from './pages/WeatherPage';
import { WastePage } from './pages/WastePage';
import { ExplanationPage } from './pages/ExplanationPage';
import { AlertsPage } from './pages/AlertsPage';
import { HistoryPage } from './pages/HistoryPage';
import { ProfilePage } from './pages/ProfilePage';
import { AuthPage } from './pages/AuthPage';
import { Sparkles, MessageSquare } from 'lucide-react';

const MainLayout: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<string>('/dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const navigate = (route: string) => {
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    switch (currentRoute) {
      case '/':
        return <LandingPage onNavigate={navigate} />;
      case '/dashboard':
        return <DashboardPage onNavigate={navigate} openChat={() => setChatOpen(true)} />;
      case '/advisor':
        return <AdvisorPage onNavigate={navigate} />;
      case '/crops':
        return <CropsPage onNavigate={navigate} />;
      case '/market':
        return <MarketPage onNavigate={navigate} />;
      case '/selling':
        return <SellingPage onNavigate={navigate} />;
      case '/profit':
        return <ProfitPage onNavigate={navigate} />;
      case '/risk':
        return <RiskPage onNavigate={navigate} />;
      case '/weather':
        return <WeatherPage onNavigate={navigate} />;
      case '/waste':
        return <WastePage onNavigate={navigate} />;
      case '/explanation':
        return <ExplanationPage onNavigate={navigate} />;
      case '/alerts':
        return <AlertsPage onNavigate={navigate} />;
      case '/history':
        return <HistoryPage onNavigate={navigate} />;
      case '/profile':
        return <ProfilePage onNavigate={navigate} />;
      case '/login':
        return <AuthPage initialMode="login" onNavigate={navigate} />;
      case '/register':
        return <AuthPage initialMode="register" onNavigate={navigate} />;
      default:
        return <DashboardPage onNavigate={navigate} openChat={() => setChatOpen(true)} />;
    }
  };

  const showSidebar = currentRoute !== '/' && currentRoute !== '/login' && currentRoute !== '/register';

  return (
    <div className="min-h-screen bg-[#F4F7F5] font-sans text-[#1A2E24] flex flex-col selection:bg-[#D8F3DC] selection:text-[#1B4332]">
      <Navbar
        currentRoute={currentRoute}
        onNavigate={navigate}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        sidebarOpen={sidebarOpen}
      />

      <div className="flex-1 flex w-full max-w-7xl mx-auto overflow-hidden">
        {showSidebar && (
          <Sidebar
            currentRoute={currentRoute}
            onNavigate={navigate}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />
        )}

        <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
          {renderContent()}
        </main>
      </div>

      {/* Floating AI Assistant FAB */}
      <button
        id="floating-ai-fab"
        onClick={() => setChatOpen(true)}
        className="fixed bottom-5 right-5 z-40 bg-[#2D6A4F] hover:bg-[#1B4332] text-white px-4 py-3 rounded-full shadow-xl shadow-[#2D6A4F]/30 flex items-center gap-2 font-bold text-xs cursor-pointer border border-[#D8F3DC]/40 transition-all hover:scale-105 active:scale-95"
      >
        <span className="text-base">🤖</span>
        <span className="hidden sm:inline">Ask AI Advisor</span>
      </button>

      {/* AI Chat Assistant Modal */}
      <ChatAssistantModal isOpen={chatOpen} onClose={() => setChatOpen(false)} />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
