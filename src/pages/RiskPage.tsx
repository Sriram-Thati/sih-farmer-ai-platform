import React from 'react';
import { useApp } from '../context/AppContext';
import { DEMO_RISK_ANALYSIS } from '../data/demoData';
import { ShieldAlert, ShieldCheck, AlertTriangle, CheckCircle2, ChevronRight } from 'lucide-react';

interface RiskPageProps {
  onNavigate: (route: string) => void;
}

export const RiskPage: React.FC<RiskPageProps> = ({ onNavigate }) => {
  const { advisorData } = useApp();
  const risk = advisorData?.risk_analysis || DEMO_RISK_ANALYSIS;

  return (
    <div className="flex-1 flex flex-col p-4 sm:p-6 bg-[#F4F7F5] text-[#1A2E24] overflow-y-auto space-y-4">
      {/* Dark Theme Header & Overall Score from Design HTML */}
      <div className="bg-[#081C15] text-white p-6 rounded-xl shadow-md border border-[#1B4332] relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-[#40916C] uppercase tracking-wider">
              5. Comprehensive Risk Analysis
            </span>
            <h1 className="text-xl font-bold text-white">Multi-Dimensional Farm Risk Assessment</h1>
            <p className="text-xs text-[#D8F3DC]/80 max-w-xl">
              Composite scoring across weather volatility, local mandi price swings, and pest vulnerability.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-white/10 p-3 rounded-xl border border-white/10 shrink-0">
            <div className="w-14 h-14 border-4 border-[#2D6A4F] bg-[#1B4332] rounded-full flex items-center justify-center text-white font-black text-lg">
              {risk.overallRiskScore}%
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase">Overall Risk</p>
              <p className="text-sm font-bold text-[#D8F3DC]">{risk.overallRiskLevel} to Moderate</p>
              <span className="text-[9px] text-[#40916C] font-semibold">Safe for Harvest</span>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#2D6A4F]/20 blur-3xl rounded-full pointer-events-none" />
      </div>

      {/* 4 Pillar Risk Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Weather Risk */}
        <div className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] font-bold text-[#52796F] uppercase">Weather Risk</span>
              <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                Caution
              </span>
            </div>
            <p className="text-xs font-bold text-[#1B4332] mt-1">Light Rain Friday (3.5mm)</p>
            <p className="text-[11px] text-[#52796F] mt-1">Clear field drainage to prevent waterlogging.</p>
          </div>
          <div className="pt-2 mt-3 border-t border-[#D8F3DC] text-[10px] font-bold text-[#2D6A4F]">
            Mitigation: Harvest prior to Friday
          </div>
        </div>

        {/* Price Risk */}
        <div className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] font-bold text-[#52796F] uppercase">Price Volatility</span>
              <span className="text-[10px] font-bold text-[#2D6A4F] bg-[#E9F5EB] px-2 py-0.5 rounded">
                Stable (Sell Now)
              </span>
            </div>
            <p className="text-xs font-bold text-[#1B4332] mt-1">8% Supply Inflow In 7 Days</p>
            <p className="text-[11px] text-[#52796F] mt-1">Spot price is currently at weekly peak.</p>
          </div>
          <div className="pt-2 mt-3 border-t border-[#D8F3DC] text-[10px] font-bold text-[#2D6A4F]">
            Mitigation: Lock in Guntur Mandi slot
          </div>
        </div>

        {/* Soil & Crop Health */}
        <div className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] font-bold text-[#52796F] uppercase">Soil & Crop Health</span>
              <span className="text-[10px] font-bold text-[#2D6A4F] bg-[#E9F5EB] px-2 py-0.5 rounded">
                Excellent
              </span>
            </div>
            <p className="text-xs font-bold text-[#1B4332] mt-1">Loam pH 6.8 Optimal</p>
            <p className="text-[11px] text-[#52796F] mt-1">No nutrient deficiency detected in leaf tissue index.</p>
          </div>
          <div className="pt-2 mt-3 border-t border-[#D8F3DC] text-[10px] font-bold text-[#2D6A4F]">
            Mitigation: Maintain drip fertigation
          </div>
        </div>

        {/* Pest & Disease */}
        <div className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] font-bold text-[#52796F] uppercase">Pest Vector</span>
              <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                Low-Moderate
              </span>
            </div>
            <p className="text-xs font-bold text-[#1B4332] mt-1">Minor thrips in neighborhood</p>
            <p className="text-[11px] text-[#52796F] mt-1">Border farms reported early fruit borer.</p>
          </div>
          <div className="pt-2 mt-3 border-t border-[#D8F3DC] text-[10px] font-bold text-[#2D6A4F]">
            Mitigation: Spray Neem Azadirachtin 1%
          </div>
        </div>
      </div>

      {/* Actionable Recommendations List */}
      <div className="bg-white p-5 rounded-xl border border-[#D8F3DC] shadow-xs space-y-3">
        <h3 className="text-xs font-bold text-[#1B4332] uppercase tracking-wider">
          Actionable Risk Mitigation Checklist
        </h3>

        <div className="space-y-2 text-xs">
          {risk.recommendations.map((rec, idx) => (
            <div key={idx} className="flex items-start gap-2.5 bg-[#F4F7F5] p-3 rounded-lg border border-[#D8F3DC]">
              <CheckCircle2 className="w-4 h-4 text-[#2D6A4F] shrink-0 mt-0.5" />
              <span className="text-[#1A2E24] font-medium">{rec}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
