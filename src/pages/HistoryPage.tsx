import React from 'react';
import { useApp } from '../context/AppContext';
import { DEMO_FARMER_HISTORY } from '../data/demoData';
import { History, CheckCircle2, TrendingUp } from 'lucide-react';

interface HistoryPageProps {
  onNavigate: (route: string) => void;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({ onNavigate }) => {
  const records = DEMO_FARMER_HISTORY;

  return (
    <div className="flex-1 flex flex-col p-4 sm:p-6 bg-[#F4F7F5] text-[#1A2E24] overflow-y-auto space-y-4">
      {/* Header */}
      <div className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs flex justify-between items-center">
        <div>
          <span className="text-[10px] font-bold text-[#40916C] uppercase tracking-wider">Historical Records</span>
          <h1 className="text-lg font-bold text-[#081C15]">Farmer Decision Log & Actual Profits</h1>
        </div>
        <span className="bg-[#E9F5EB] text-[#2D6A4F] text-xs font-bold px-2.5 py-1 rounded border border-[#D8F3DC]">
          2 Past Harvests
        </span>
      </div>

      {/* History Cards */}
      <div className="space-y-3">
        {records.map((r) => (
          <div key={r.id} className="bg-white p-5 rounded-xl border border-[#D8F3DC] shadow-xs space-y-3">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-[#D8F3DC] pb-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{r.crop === 'Tomato' ? '🍅' : '🌶️'}</span>
                <div>
                  <h3 className="text-sm font-bold text-[#1B4332]">{r.crop} • {r.date}</h3>
                  <p className="text-[11px] text-[#52796F]">{r.quantityKg.toLocaleString('en-IN')} kg on {r.landArea} Acres in {r.location}</p>
                </div>
              </div>
              <span className="bg-[#E9F5EB] text-[#2D6A4F] text-xs font-bold px-2.5 py-0.5 rounded">
                Outcome: {r.outcomeStatus}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-[#F4F7F5] p-3 rounded-lg border border-[#D8F3DC]">
              <div>
                <span className="text-[9px] text-[#52796F] uppercase font-bold">Signal</span>
                <p className="font-bold text-[#1B4332]">{r.sellingDecision}</p>
              </div>
              <div>
                <span className="text-[9px] text-[#52796F] uppercase font-bold">Mandi</span>
                <p className="font-bold text-[#1B4332]">{r.chosenMarket}</p>
              </div>
              <div>
                <span className="text-[9px] text-[#52796F] uppercase font-bold">Expected Net</span>
                <p className="font-bold text-[#1B4332]">₹{r.expectedProfit.toLocaleString('en-IN')}</p>
              </div>
              <div>
                <span className="text-[9px] text-[#2D6A4F] uppercase font-bold">Actual Take-Home</span>
                <p className="font-black text-[#2D6A4F]">₹{(r.actualProfit || 0).toLocaleString('en-IN')}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
