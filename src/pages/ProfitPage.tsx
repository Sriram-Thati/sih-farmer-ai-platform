import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DEMO_PROFIT_ESTIMATION } from '../data/demoData';
import { DollarSign, Sliders, TrendingUp, PieChart as PieIcon, ArrowRight } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

interface ProfitPageProps {
  onNavigate: (route: string) => void;
}

export const ProfitPage: React.FC<ProfitPageProps> = ({ onNavigate }) => {
  const { advisorData, profile } = useApp();
  const profitData = advisorData?.profit_estimation || DEMO_PROFIT_ESTIMATION;

  const [seedCost, setSeedCost] = useState(profitData.costs.seedCost || 6000);
  const [fertilizerCost, setFertilizerCost] = useState(profitData.costs.fertilizerCost || 6000);
  const [laborCost, setLaborCost] = useState(profitData.costs.laborCost || 5000);
  const [transportCost, setTransportCost] = useState(profitData.costs.transportationCost || 1500);

  const totalCalculatedCost = seedCost + fertilizerCost + laborCost + transportCost + (profitData.costs.irrigationCost || 1500);
  const calculatedRevenue = profitData.revenue || 105000;
  const netProfit = calculatedRevenue - totalCalculatedCost;
  const marginPercent = Math.round((netProfit / calculatedRevenue) * 100);

  const costBreakdown = [
    { name: 'Seed Cost', value: seedCost, color: '#2D6A4F' },
    { name: 'Fertilizer & Nutrition', value: fertilizerCost, color: '#40916C' },
    { name: 'Labor & Weeding', value: laborCost, color: '#74C69D' },
    { name: 'Transport & Freight', value: transportCost, color: '#B7E4C7' },
    { name: 'Irrigation & Power', value: profitData.costs.irrigationCost || 1500, color: '#52796F' }
  ];

  return (
    <div className="flex-1 flex flex-col p-4 sm:p-6 bg-[#F4F7F5] text-[#1A2E24] overflow-y-auto space-y-4">
      {/* Header */}
      <div className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <span className="text-[10px] font-bold text-[#40916C] uppercase tracking-wider">Pillar 4 Intelligence</span>
          <h1 className="text-lg font-bold text-[#081C15]">Profit Analytics & Dynamic Cost Simulation</h1>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-[#E9F5EB] text-[#2D6A4F] text-xs font-bold px-2.5 py-1 rounded border border-[#D8F3DC]">
            Net Margin: {marginPercent}%
          </span>
        </div>
      </div>

      {/* Top 3 Summary Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs">
          <span className="text-[10px] font-bold text-[#52796F] uppercase">Gross Revenue</span>
          <p className="text-xl font-black text-[#1B4332] mt-1">₹{calculatedRevenue.toLocaleString('en-IN')}</p>
          <p className="text-[10px] text-[#52796F] mt-0.5">Based on ~8,500 kg yield @ ₹24/kg</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs">
          <span className="text-[10px] font-bold text-[#52796F] uppercase">Total Input Cost</span>
          <p className="text-xl font-black text-rose-700 mt-1">₹{totalCalculatedCost.toLocaleString('en-IN')}</p>
          <p className="text-[10px] text-[#52796F] mt-0.5">Seeds, fertilizers, labor & transport</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-[#2D6A4F] ring-2 ring-[#2D6A4F]/20 shadow-xs">
          <span className="text-[10px] font-bold text-[#2D6A4F] uppercase">Net Take-Home Profit</span>
          <p className="text-2xl font-black text-[#2D6A4F] mt-1">₹{netProfit.toLocaleString('en-IN')}</p>
          <p className="text-[10px] font-bold text-[#2D6A4F] mt-0.5">ROI: {profitData.roiPercent || 425}%</p>
        </div>
      </div>

      {/* 2-Column: Interactive Cost Sliders & Cost Distribution Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Sliders */}
        <div className="bg-white p-5 rounded-xl border border-[#D8F3DC] shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#D8F3DC] pb-2">
            <h3 className="text-xs font-bold text-[#1B4332] uppercase tracking-wider flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-[#2D6A4F]" />
              Adjust Variable Input Costs
            </h3>
            <span className="text-[10px] text-[#52796F]">Live Dynamic Update</span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>Seed Cost</span>
                <span className="text-[#2D6A4F]">₹{seedCost.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="2000"
                max="15000"
                step="500"
                value={seedCost}
                onChange={(e) => setSeedCost(Number(e.target.value))}
                className="w-full accent-[#2D6A4F] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>Fertilizer & Micro-Nutrients</span>
                <span className="text-[#2D6A4F]">₹{fertilizerCost.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="2000"
                max="15000"
                step="500"
                value={fertilizerCost}
                onChange={(e) => setFertilizerCost(Number(e.target.value))}
                className="w-full accent-[#2D6A4F] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>Labor, Weeding & Harvesting</span>
                <span className="text-[#2D6A4F]">₹{laborCost.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="2000"
                max="15000"
                step="500"
                value={laborCost}
                onChange={(e) => setLaborCost(Number(e.target.value))}
                className="w-full accent-[#2D6A4F] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>Transport & Vehicle Hire</span>
                <span className="text-[#2D6A4F]">₹{transportCost.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="500"
                max="8000"
                step="250"
                value={transportCost}
                onChange={(e) => setTransportCost(Number(e.target.value))}
                className="w-full accent-[#2D6A4F] cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Cost Distribution Chart */}
        <div className="bg-white p-5 rounded-xl border border-[#D8F3DC] shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold text-[#1B4332] uppercase tracking-wider mb-2">
              Expense Distribution Breakdown
            </h3>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={costBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {costBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v: any) => `₹${Number(v).toLocaleString('en-IN')}`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[10px] pt-2 border-t border-[#D8F3DC]">
            {costBreakdown.map((item, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-gray-600 truncate">{item.name}:</span>
                <span className="font-bold text-[#1A2E24]">₹{item.value.toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
