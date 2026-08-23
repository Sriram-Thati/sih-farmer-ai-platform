import React from 'react';
import { useApp } from '../context/AppContext';
import { DEMO_MARKETS_DATA } from '../data/demoData';
import { Store, Navigation, ArrowRight, CheckCircle2, TrendingUp } from 'lucide-react';

interface MarketPageProps {
  onNavigate: (route: string) => void;
}

export const MarketPage: React.FC<MarketPageProps> = ({ onNavigate }) => {
  const { advisorData, profile, t } = useApp();
  const markets = advisorData?.market_recommendation?.allMarkets || DEMO_MARKETS_DATA["Guntur"];

  return (
    <div className="flex-1 flex flex-col p-4 sm:p-6 bg-[#F4F7F5] text-[#1A2E24] overflow-y-auto space-y-4">
      {/* Header */}
      <div className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <span className="text-[10px] font-bold text-[#40916C] uppercase tracking-wider">Pillar 2 Intelligence</span>
          <h1 className="text-lg font-bold text-[#081C15]">Where to Sell: Mandi Price & Net Return Arbitrage</h1>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="bg-[#E9F5EB] text-[#2D6A4F] px-2.5 py-1 rounded font-bold border border-[#D8F3DC]">
            Active Mandi Network: 3 Mandis
          </span>
        </div>
      </div>

      {/* Comparative Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {markets.map((m, idx) => (
          <div
            key={idx}
            className={`bg-white p-4 rounded-xl border shadow-xs flex flex-col justify-between transition-all ${
              m.isRecommended
                ? 'border-[#2D6A4F] ring-2 ring-[#2D6A4F]/20'
                : 'border-[#D8F3DC]'
            }`}
          >
            <div>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-sm font-bold text-[#1B4332]">{m.marketName}</h3>
                  <p className="text-[10px] text-[#52796F]">{m.distanceKm} km away • ~{m.transitTimeHours} hrs transport</p>
                </div>
                {m.isRecommended && (
                  <span className="bg-[#2D6A4F] text-white text-[9px] font-black uppercase px-2 py-0.5 rounded">
                    TOP CHOICE
                  </span>
                )}
              </div>

              <div className="bg-[#F4F7F5] p-3 rounded-lg my-3 space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-600">Mandi Price:</span>
                  <span className="font-bold text-[#1A2E24]">₹{m.currentPricePerQuintal}/qtl</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Transport Rate:</span>
                  <span className="font-semibold text-rose-700">-₹{m.transportCostPerQuintal}/qtl</span>
                </div>
                <div className="flex justify-between font-bold pt-1.5 border-t border-[#D8F3DC] text-[#1B4332]">
                  <span>Net Return:</span>
                  <span className="text-sm text-[#2D6A4F]">₹{m.expectedNetReturn.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-[#D8F3DC] flex justify-between items-center text-[10px]">
              <span className="text-[#52796F]">Demand: <strong className="text-[#1B4332]">{m.demandStatus}</strong></span>
              <span className="text-[#2D6A4F] font-bold">★ {m.rating}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Financial Comparison Table */}
      <div className="bg-white p-5 rounded-xl border border-[#D8F3DC] shadow-xs">
        <h3 className="text-xs font-bold text-[#1B4332] uppercase tracking-wider mb-3">
          Transport & Net Profit Breakdown (Based on ~80 Quintals Harvest)
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#F4F7F5] text-[#52796F] uppercase text-[10px] font-bold">
              <tr>
                <th className="py-2.5 px-3 rounded-l-lg">Mandi / Market</th>
                <th className="py-2.5 px-3">Distance</th>
                <th className="py-2.5 px-3">Gross Mandi Rate</th>
                <th className="py-2.5 px-3">Gross Revenue</th>
                <th className="py-2.5 px-3">Total Transport</th>
                <th className="py-2.5 px-3 rounded-r-lg font-black text-[#1B4332]">Net Take-Home</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8F3DC]">
              {markets.map((m, idx) => (
                <tr key={idx} className={m.isRecommended ? 'bg-[#E9F5EB]/40 font-semibold' : ''}>
                  <td className="py-3 px-3 flex items-center gap-1.5">
                    {m.isRecommended && <CheckCircle2 className="w-3.5 h-3.5 text-[#2D6A4F]" />}
                    <span>{m.marketName}</span>
                  </td>
                  <td className="py-3 px-3 text-[#52796F]">{m.distanceKm} km</td>
                  <td className="py-3 px-3 font-bold text-[#1A2E24]">₹{m.currentPricePerQuintal}</td>
                  <td className="py-3 px-3 text-gray-700">₹{m.expectedGrossRevenue.toLocaleString('en-IN')}</td>
                  <td className="py-3 px-3 text-rose-600">-₹{m.transportTotalCost.toLocaleString('en-IN')}</td>
                  <td className="py-3 px-3 text-sm font-black text-[#2D6A4F]">
                    ₹{m.expectedNetReturn.toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
