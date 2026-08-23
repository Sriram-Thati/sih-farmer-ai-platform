import React from 'react';
import { useApp } from '../context/AppContext';
import { Bell, AlertTriangle, CheckCircle2, Info, ArrowRight } from 'lucide-react';

interface AlertsPageProps {
  onNavigate: (route: string) => void;
}

export const AlertsPage: React.FC<AlertsPageProps> = ({ onNavigate }) => {
  const { alerts, markAlertRead } = useApp();

  return (
    <div className="flex-1 flex flex-col p-4 sm:p-6 bg-[#F4F7F5] text-[#1A2E24] overflow-y-auto space-y-4">
      {/* Header */}
      <div className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <span className="text-[10px] font-bold text-[#40916C] uppercase tracking-wider">Telemetry Notifications</span>
          <h1 className="text-lg font-bold text-[#081C15]">Smart Alerts & Real-Time Signals</h1>
        </div>
        <span className="bg-[#E9F5EB] text-[#2D6A4F] text-xs font-bold px-2.5 py-1 rounded border border-[#D8F3DC]">
          {alerts.length} Total Alerts
        </span>
      </div>

      {/* Alerts Feed */}
      <div className="space-y-3">
        {alerts.map((a) => (
          <div
            key={a.id}
            onClick={() => markAlertRead(a.id)}
            className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 ${
              !a.isRead
                ? 'bg-white border-[#2D6A4F] shadow-xs'
                : 'bg-white/80 border-[#D8F3DC] opacity-80'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm shrink-0 ${
                  a.severity === 'warning'
                    ? 'bg-amber-100 text-amber-800'
                    : a.severity === 'success'
                    ? 'bg-[#E9F5EB] text-[#2D6A4F]'
                    : 'bg-blue-50 text-blue-800'
                }`}
              >
                {a.category === 'weather' ? '🌦️' : a.category === 'price' ? '📈' : '🌱'}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xs font-bold text-[#1B4332]">{a.title}</h3>
                  {!a.isRead && (
                    <span className="w-2 h-2 rounded-full bg-[#2D6A4F]" />
                  )}
                </div>
                <p className="text-xs text-[#52796F] mt-0.5">{a.message}</p>
                <span className="text-[10px] text-gray-400 mt-1 block">{a.timestamp}</span>
              </div>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                markAlertRead(a.id);
                if (a.category === 'price') onNavigate('/selling');
                else if (a.category === 'weather') onNavigate('/weather');
                else if (a.category === 'crop') onNavigate('/waste');
              }}
              className="text-xs font-bold text-[#2D6A4F] hover:text-[#1B4332] flex items-center gap-1 self-end sm:self-center"
            >
              <span>View Module</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
