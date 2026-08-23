import React from 'react';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard,
  Sprout,
  TrendingUp,
  Store,
  Clock,
  DollarSign,
  ShieldAlert,
  CloudSun,
  Recycle,
  HelpCircle,
  Bell,
  History,
  User,
  LogOut,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentRoute,
  onNavigate,
  isOpen,
  onClose
}) => {
  const { t, signOut, unreadAlertsCount, profile, user } = useApp();

  const menuItems = [
    { route: '/dashboard', label: t.dashboard, icon: '📊', isEmoji: true, badge: null },
    { route: '/advisor', label: t.aiAdvisor, icon: '🤖', isEmoji: true, badge: 'AI Engine', highlight: true },
    { route: '/crops', label: t.crops, icon: '🌱', isEmoji: true, badge: null },
    { route: '/market', label: t.market, icon: '🏷️', isEmoji: true, badge: null },
    { route: '/selling', label: t.selling, icon: '📈', isEmoji: true, badge: null },
    { route: '/profit', label: t.profit, icon: '💰', isEmoji: true, badge: null },
    { route: '/risk', label: t.risk, icon: '⚠️', isEmoji: true, badge: null },
    { route: '/weather', label: t.weather, icon: '🌦️', isEmoji: true, badge: null },
    { route: '/waste', label: t.waste, icon: '♻️', isEmoji: true, badge: 'Eco' },
    { route: '/explanation', label: t.explanation, icon: '💡', isEmoji: true, badge: null },
    { route: '/alerts', label: t.alerts, icon: '🔔', isEmoji: true, badge: unreadAlertsCount > 0 ? `${unreadAlertsCount}` : null },
    { route: '/history', label: t.history, icon: '📜', isEmoji: true, badge: null },
    { route: '/profile', label: t.profile, icon: '👤', isEmoji: true, badge: null },
  ];

  const handleItemClick = (route: string) => {
    onNavigate(route);
    onClose();
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden backdrop-blur-xs transition-opacity"
          onClick={onClose}
        />
      )}

      <aside
        id="app-sidebar"
        className={`fixed md:sticky top-14 z-40 h-[calc(100vh-3.5rem)] w-64 bg-[#1B4332] text-white flex flex-col justify-between transition-transform duration-300 ease-in-out shrink-0 overflow-y-auto border-r border-[#2D6A4F] ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Navigation list */}
        <div className="flex-1 px-3 space-y-1 mt-3">
          <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#D8F3DC]/60">
            Agricultural Intelligence
          </div>

          {menuItems.map((item) => {
            const isActive = currentRoute === item.route;

            return (
              <button
                key={item.route}
                id={`sidebar-link-${item.route.replace('/', '')}`}
                onClick={() => handleItemClick(item.route)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-all group ${
                  isActive
                    ? 'bg-[#2D6A4F] text-white shadow-sm'
                    : item.highlight
                    ? 'bg-[#40916C]/20 text-[#D8F3DC] border border-[#40916C]/30 hover:bg-[#2D6A4F]/50'
                    : 'text-[#D8F3DC]/80 hover:bg-[#2D6A4F]/50 hover:text-white'
                }`}
              >
                <div className="flex items-center space-x-2.5 truncate">
                  <span className="text-sm shrink-0 opacity-90">{item.icon}</span>
                  <span className="truncate">{item.label}</span>
                </div>

                <div className="flex items-center space-x-1">
                  {item.badge && (
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                        isActive
                          ? 'bg-[#1B4332] text-[#D8F3DC]'
                          : item.route === '/alerts'
                          ? 'bg-amber-400 text-[#081C15]'
                          : 'bg-[#40916C] text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-[#D8F3DC]" />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom Profile card */}
        <div className="p-3 border-t border-[#2D6A4F] bg-[#1B4332]">
          <div
            onClick={() => onNavigate('/profile')}
            className="flex items-center gap-2.5 bg-white/10 p-2.5 rounded-lg cursor-pointer hover:bg-white/15 transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-[#D8F3DC] text-[#1B4332] flex items-center justify-center font-bold text-xs shrink-0">
              {profile.name
                ? profile.name.trim().split(' ').length > 1
                  ? (profile.name.trim().split(' ')[0][0] + profile.name.trim().split(' ')[profile.name.trim().split(' ').length - 1][0]).toUpperCase()
                  : profile.name.substring(0, 2).toUpperCase()
                : 'FA'}
            </div>
            <div className="truncate min-w-0">
              <p className="text-xs font-bold text-white truncate">{profile.name || 'Farmer'}</p>
              <p className="text-[10px] text-[#D8F3DC]/70 truncate">{profile.location}, {profile.state || 'Andhra Pradesh'}</p>
            </div>
          </div>

          <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#2D6A4F]/60 text-[10px] text-[#D8F3DC]/70">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#40916C] animate-pulse"></span>
              Online v1.0
            </span>
            <button
              onClick={signOut}
              className="text-[#D8F3DC]/80 hover:text-rose-300 transition-colors flex items-center gap-1"
            >
              <LogOut className="w-3 h-3" />
              <span>{t.logout}</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
