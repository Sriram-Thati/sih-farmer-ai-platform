import React from 'react';
import { useApp } from '../context/AppContext';
import { Sprout, Globe, Bell, User, LogOut, Menu, X } from 'lucide-react';
import { Language } from '../types';

interface NavbarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  toggleSidebar: () => void;
  sidebarOpen: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  toggleSidebar,
  sidebarOpen
}) => {
  const { user, profile, language, setLanguage, t, unreadAlertsCount, signOut } = useApp();

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLanguage(e.target.value as Language);
  };

  return (
    <header className="sticky top-0 z-30 bg-[#1B4332] text-white border-b border-[#2D6A4F] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          {/* Brand & Mobile Menu Toggle */}
          <div className="flex items-center space-x-3">
            {currentRoute !== '/' && (
              <button
                id="sidebar-toggle-btn"
                onClick={toggleSidebar}
                className="p-1.5 rounded-lg text-[#D8F3DC] hover:text-white hover:bg-[#2D6A4F] focus:outline-none md:hidden"
                aria-label="Toggle navigation"
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            )}
            <div
              id="brand-logo"
              onClick={() => onNavigate('/')}
              className="flex items-center space-x-2.5 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-lg bg-[#40916C] flex items-center justify-center font-bold text-base shadow-sm">
                <span>🌱</span>
              </div>
              <div className="flex flex-col">
                <span className="text-base font-bold leading-none tracking-tight text-white flex items-center gap-1.5">
                  Farming <span className="text-[10px] font-bold uppercase tracking-widest text-[#D8F3DC] bg-[#2D6A4F] px-1.5 py-0.5 rounded">Advisor</span>
                </span>
                <span className="text-[9px] uppercase tracking-widest text-[#D8F3DC]/70 mt-0.5">Agricultural Intelligence</span>
              </div>
            </div>
          </div>

          {/* Center Navigation */}
          {user && (
            <div className="hidden lg:flex items-center space-x-1">
              <button
                onClick={() => onNavigate('/dashboard')}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors ${
                  currentRoute === '/dashboard' ? 'bg-[#2D6A4F] text-white shadow-sm' : 'text-[#D8F3DC]/80 hover:bg-[#2D6A4F]/50 hover:text-white'
                }`}
              >
                {t.dashboard}
              </button>
              <button
                onClick={() => onNavigate('/advisor')}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors flex items-center gap-1 ${
                  currentRoute === '/advisor' ? 'bg-[#40916C] text-white shadow-sm' : 'text-[#D8F3DC]/80 hover:bg-[#2D6A4F]/50 hover:text-white'
                }`}
              >
                <span>✨</span>
                {t.aiAdvisor}
              </button>
              <button
                onClick={() => onNavigate('/market')}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors ${
                  currentRoute === '/market' ? 'bg-[#2D6A4F] text-white' : 'text-[#D8F3DC]/80 hover:bg-[#2D6A4F]/50 hover:text-white'
                }`}
              >
                {t.market}
              </button>
              <button
                onClick={() => onNavigate('/selling')}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors ${
                  currentRoute === '/selling' ? 'bg-[#2D6A4F] text-white' : 'text-[#D8F3DC]/80 hover:bg-[#2D6A4F]/50 hover:text-white'
                }`}
              >
                {t.selling}
              </button>
            </div>
          )}

          {/* Right Action Tools: Language, Alerts, Profile / Auth */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Language Selector */}
            <div className="flex items-center bg-[#2D6A4F]/80 rounded-md px-2 py-1 border border-[#40916C]/40 text-xs">
              <Globe className="w-3.5 h-3.5 text-[#D8F3DC] mr-1 hidden sm:inline" />
              <select
                id="language-select"
                value={language}
                onChange={handleLanguageChange}
                aria-label="Select Language"
                className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer text-xs pr-1"
              >
                <option value="en" className="text-[#1A2E24]">English (EN)</option>
                <option value="te" className="text-[#1A2E24]">తెలుగు (TE)</option>
                <option value="hi" className="text-[#1A2E24]">हिन्दी (HI)</option>
              </select>
            </div>

            {/* Smart Alerts Badge */}
            {user && (
              <button
                id="alerts-bell-btn"
                onClick={() => onNavigate('/alerts')}
                className="relative p-1.5 rounded-md text-[#D8F3DC] hover:text-white hover:bg-[#2D6A4F] transition-colors"
                title="Smart Alerts"
                aria-label="Smart Alerts"
              >
                <Bell className="w-4 h-4" />
                {unreadAlertsCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-amber-400 text-[#081C15] text-[9px] font-black flex items-center justify-center shadow">
                    {unreadAlertsCount}
                  </span>
                )}
              </button>
            )}

            {/* Auth / Profile CTA */}
            {user ? (
              <div className="flex items-center space-x-1.5">
                <button
                  id="profile-nav-btn"
                  onClick={() => onNavigate('/profile')}
                  className="flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors border border-white/10"
                >
                  <div className="w-5 h-5 rounded-full bg-[#D8F3DC] text-[#1B4332] flex items-center justify-center font-bold text-[10px]">
                    {profile.name
                      ? profile.name.trim().split(' ').length > 1
                        ? (profile.name.trim().split(' ')[0][0] + profile.name.trim().split(' ')[profile.name.trim().split(' ').length - 1][0]).toUpperCase()
                        : profile.name.substring(0, 2).toUpperCase()
                      : 'FA'}
                  </div>
                  <span className="hidden sm:inline text-xs">{profile.name || user.displayName || 'Farmer'}</span>
                </button>
                <button
                  id="logout-btn"
                  onClick={signOut}
                  className="p-1.5 rounded-md text-[#D8F3DC] hover:text-rose-300 hover:bg-[#2D6A4F] transition-colors"
                  title={t.logout}
                  aria-label={t.logout}
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-1.5">
                <button
                  id="nav-login-btn"
                  onClick={() => onNavigate('/login')}
                  className="px-2.5 py-1 rounded-md text-xs font-semibold text-[#D8F3DC] hover:text-white hover:bg-[#2D6A4F] transition-colors"
                >
                  {t.login}
                </button>
                <button
                  id="nav-register-btn"
                  onClick={() => onNavigate('/register')}
                  className="px-3 py-1 rounded-md text-xs font-bold bg-[#40916C] hover:bg-[#2D6A4F] text-white shadow-sm transition-colors"
                >
                  {t.register}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
