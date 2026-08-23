import React from 'react';
import { useApp } from '../context/AppContext';
import { DEMO_SELLING_PREDICTION } from '../data/demoData';
import { TrendingDown, ArrowDownRight, Clock, AlertTriangle, ShieldCheck } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface SellingPageProps {
  onNavigate: (route: string) => void;
}

export const SellingPage: React.FC<SellingPageProps> = ({ onNavigate }) => {
  const { advisorData, profile, t } = useApp();
  const selling = advisorData?.selling_prediction || DEMO_SELLING_PREDICTION;

  const chartData = selling.priceHistory || [
    { date: '10d Ago', price: 2100 },
    { date: '7d Ago', price: 2250 },
    { date: '4d Ago', price: 2350 },
    { date: 'Today', price: 2400 },
    { date: '+3d', price: 2320 },
    { date: '+7d', price: 2200 },
    { date: '+14d', price: 2100 }
  ];

  return (
    <div className="flex-1 flex flex-col p-4 sm:p-6 bg-[#F4F7F5] text-[#1A2E24] overflow-y-auto space-y-4">
      {/* Header */}
      <div className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <span className="text-[10px] font-bold text-[#40916C] uppercase tracking-wider">Pillar 3 Intelligence</span>
          <h1 className="text-lg font-bold text-[#081C15]">When to Sell: Real-Time Price Trend & Optimal Timing</h1>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-rose-100 text-rose-800 text-xs font-bold px-2.5 py-1 rounded border border-rose-200 flex items-center gap-1">
            <ArrowDownRight className="w-3.5 h-3.5" />
            Supply Surge Forecasted
          </span>
        </div>
      </div>

      {/* Decision Banner */}
      <div className="bg-white p-5 rounded-xl border border-[#D8F3DC] shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#E9F5EB] border-2 border-[#2D6A4F] flex flex-col items-center justify-center text-[#2D6A4F] shrink-0">
            <span className="text-[10px] font-bold uppercase">Signal</span>
            <span className="text-sm font-black">{selling.recommendedAction}</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-[#1B4332]">{selling.bestSellingWindow}</h2>
              <span className="text-[10px] font-bold bg-[#D8F3DC] text-[#1B4332] px-2 py-0.5 rounded">
                {selling.confidence}% Confidence
              </span>
            </div>
            <p className="text-xs text-[#52796F] mt-1 leading-relaxed max-w-xl">
              {selling.reason}
            </p>
          </div>
        </div>

        <div className="bg-[#F4F7F5] p-3 rounded-lg border border-[#D8F3DC] text-right shrink-0">
          <span className="text-[10px] font-bold text-[#52796F] uppercase">Current Mandi Benchmark</span>
          <p className="text-xl font-black text-[#2D6A4F]">₹{selling.currentPricePerQuintal}/qtl</p>
          <span className="text-[10px] font-semibold text-rose-600">Expected to reach ₹{selling.predictedPriceIn7Days} in 7d</span>
        </div>
      </div>

      {/* Trend Forecast Chart */}
      <div className="bg-white p-5 rounded-xl border border-[#D8F3DC] shadow-xs">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-xs font-bold text-[#1B4332] uppercase tracking-wider">
              14-Day Price Trajectory & Harvest Window
            </h3>
            <p className="text-[11px] text-[#52796F]">Historical spot prices vs. AI forward supply projection</p>
          </div>
          <span className="text-[10px] font-bold text-[#2D6A4F] bg-[#E9F5EB] px-2 py-1 rounded">
            Peak Window: TODAY
          </span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="priceColor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2D6A4F" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#2D6A4F" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="date" stroke="#52796F" fontSize={11} />
              <YAxis domain={['dataMin - 100', 'dataMax + 100']} stroke="#52796F" fontSize={11} tickFormatter={(v) => `₹${v}`} />
              <Tooltip formatter={(value: any) => [`₹${value}/qtl`, 'Mandi Price']} />
              <Area type="monotone" dataKey="price" stroke="#2D6A4F" strokeWidth={2.5} fillOpacity={1} fill="url(#priceColor)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
