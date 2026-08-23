import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  TrendingUp,
  Store,
  Clock,
  DollarSign,
  ShieldAlert,
  Recycle,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  RefreshCw,
  Sliders,
  ExternalLink,
  Layers,
  Leaf,
  CloudSun,
  Droplets,
  Wind
} from 'lucide-react';
import { CROPS_MASTER } from '../data/cropIntelligence';

interface DashboardPageProps {
  onNavigate: (route: string) => void;
  openChat: () => void;
}

function getCropEmoji(cropName?: string): string {
  if (!cropName) return '🌱';
  const name = cropName.toLowerCase();
  if (name.includes('tomato')) return '🍅';
  if (name.includes('chilli') || name.includes('mirchi')) return '🌶️';
  if (name.includes('cotton')) return '🧶';
  if (name.includes('paddy') || name.includes('rice')) return '🌾';
  if (name.includes('maize') || name.includes('corn')) return '🌽';
  if (name.includes('onion')) return '🧅';
  if (name.includes('groundnut') || name.includes('peanut')) return '🥜';
  if (name.includes('soybean')) return '🫘';
  return '🌱';
}

const AVAILABLE_CROPS = [
  { name: 'Tomato', emoji: '🍅', label: 'Tomato (టమోటా)' },
  { name: 'Chilli', emoji: '🌶️', label: 'Chilli (మిర్చి)' },
  { name: 'Cotton', emoji: '🧶', label: 'Cotton (పత్తి)' },
  { name: 'Paddy / Rice', emoji: '🌾', label: 'Paddy / Rice (వరి)' },
  { name: 'Maize / Corn', emoji: '🌽', label: 'Maize (మొక్కజొన్న)' },
  { name: 'Onion', emoji: '🧅', label: 'Onion (ఉల్లిపాయ)' },
  { name: 'Groundnut', emoji: '🥜', label: 'Groundnut (వేరుశనగ)' }
];

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate, openChat }) => {
  const { advisorData, profile, t, loadingAdvisor, runAdvisor, changeCrop, refreshWeather } = useApp();

  const [simLandArea, setSimLandArea] = useState<number>(profile.landArea || 2);
  const [simYieldMultiplier, setSimYieldMultiplier] = useState<number>(1);
  const [switchingCrop, setSwitchingCrop] = useState<string | null>(null);

  // Keep simulator in sync when profile updates
  useEffect(() => {
    if (profile.landArea) {
      setSimLandArea(profile.landArea);
    }
  }, [profile.landArea]);

  const handleCropSelect = async (newCropName: string) => {
    if (newCropName === (crop?.name || profile.currentCrop)) return;
    setSwitchingCrop(newCropName);
    try {
      await changeCrop(newCropName);
    } finally {
      setSwitchingCrop(null);
    }
  };

  if (loadingAdvisor && !advisorData) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-12 bg-[#F4F7F5]">
        <div className="w-12 h-12 rounded-full border-4 border-[#2D6A4F] border-t-transparent animate-spin mb-4" />
        <h3 className="text-base font-bold text-[#1B4332]">{t.generatingAnalysis}</h3>
        <p className="text-xs text-[#52796F] mt-1">Grounding Soil, Mandi & Weather Data...</p>
      </div>
    );
  }

  const crop = advisorData?.crop_recommendation?.topCrop;
  const market = advisorData?.market_recommendation?.bestMarket;
  const selling = advisorData?.selling_prediction;
  const profit = advisorData?.profit_estimation;
  const risk = advisorData?.risk_analysis;
  const waste = advisorData?.waste_recommendation;
  const weather = advisorData?.weather;

  const currentCropName = crop?.name || profile.currentCrop || 'Tomato';
  const cropEmoji = getCropEmoji(currentCropName);

  // Simulator values
  const simulatedYieldKg = Math.round((crop?.expectedYieldKgPerAcre || 4000) * simLandArea * simYieldMultiplier);
  const simulatedPriceQuintal = market?.currentPricePerQuintal || 2400;
  const simulatedRevenue = Math.round((simulatedYieldKg / 100) * simulatedPriceQuintal);
  const simulatedCost = Math.round((profit?.totalCost || 20000) * (simLandArea / (profile.landArea || 2)));
  const simulatedNet = simulatedRevenue - simulatedCost;

  return (
    <div className="flex-1 flex flex-col p-4 sm:p-6 space-y-4 sm:space-y-6 overflow-y-auto bg-[#F4F7F5] text-[#1A2E24]">
      {/* Header */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="flex flex-col">
          <h1 className="text-xl sm:text-2xl font-bold text-[#081C15] flex items-center gap-2">
            <span>Farmer Dashboard</span>
            <span className="text-[10px] uppercase font-bold tracking-wider bg-[#D8F3DC] text-[#1B4332] px-2 py-0.5 rounded border border-[#40916C]/30 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2D6A4F] animate-ping" />
              Live Telemetry
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-[#52796F]">
            Farm Overview for <strong>{profile.name || 'Ramesh'}</strong> • {profile.location || 'Guntur'}, {profile.state || 'Andhra Pradesh'} ({profile.landArea || 2} Acres • {profile.soilType || 'Loamy'} Soil)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Accurate Weather Pill */}
          <div
            id="dash-weather-pill"
            onClick={() => onNavigate('/weather')}
            title="Click to view full 7-Day Precision Weather Forecast & Spray Advisories"
            className="bg-white px-3 py-1.5 rounded-lg border border-[#D8F3DC] flex items-center gap-3 cursor-pointer hover:border-[#2D6A4F] hover:shadow-xs transition-all"
          >
            <div className="text-right">
              <div className="flex items-center justify-end gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <p className="text-[9px] font-bold uppercase text-[#52796F]">{weather?.location?.split(',')[0] || profile.location || 'Guntur'}</p>
              </div>
              <p className="text-xs font-bold text-[#081C15]">
                {weather?.temperature ? `${weather.temperature}°C` : '28°C'} • {weather?.condition || 'Partly Cloudy'}
              </p>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#E9F5EB] flex items-center justify-center text-base shrink-0">
              {weather?.forecastDays?.[0]?.icon || '⛅'}
            </div>
          </div>

          {/* Ask AI Advisor CTA */}
          <button
            id="dash-ask-advisor-btn"
            onClick={openChat}
            className="bg-[#2D6A4F] hover:bg-[#1B4332] text-white px-4 py-2 rounded-lg font-bold text-xs shadow-md shadow-[#2D6A4F]/20 flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D8F3DC]" />
            <span>{t.askAdvisor}</span>
          </button>
        </div>
      </header>

      {/* Interactive Crop Switcher Bar */}
      <div className="bg-white p-3 sm:p-4 rounded-xl border border-[#D8F3DC] shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#E9F5EB] border border-[#D8F3DC] flex items-center justify-center text-lg shrink-0">
            {cropEmoji}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase text-[#40916C] tracking-wider">Active Farm Crop</span>
              {switchingCrop && (
                <span className="text-[10px] text-[#2D6A4F] font-bold flex items-center gap-1 animate-pulse">
                  <RefreshCw className="w-3 h-3 animate-spin" /> Switching to {switchingCrop}...
                </span>
              )}
            </div>
            <h2 className="text-sm font-bold text-[#081C15]">
              {crop?.name || currentCropName} {crop?.localName ? `(${crop.localName})` : ''}
            </h2>
          </div>
        </div>

        {/* Crop Pills */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          <span className="text-[11px] font-semibold text-[#52796F] mr-1 hidden sm:inline">Switch Crop:</span>
          {AVAILABLE_CROPS.map((c) => {
            const isSelected = currentCropName.toLowerCase().includes(c.name.toLowerCase()) || c.name.toLowerCase().includes(currentCropName.toLowerCase());
            return (
              <button
                key={c.name}
                id={`crop-pill-${c.name.toLowerCase().replace(/[^a-z]/g, '')}`}
                onClick={() => handleCropSelect(c.name)}
                disabled={loadingAdvisor}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-[#2D6A4F] text-white shadow-xs scale-102 ring-2 ring-[#2D6A4F]/30'
                    : 'bg-[#F4F7F5] text-[#1B4332] hover:bg-[#E9F5EB] border border-[#D8F3DC]'
                }`}
              >
                <span>{c.emoji}</span>
                <span>{c.name}</span>
                {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white ml-0.5" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4 Core Pillars Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 1. What to Grow? */}
        <div
          id="dash-card-what-to-grow"
          onClick={() => onNavigate('/crops')}
          className="bg-white p-4 rounded-xl shadow-xs border border-[#D8F3DC] flex flex-col justify-between cursor-pointer hover:border-[#2D6A4F] transition-all group"
        >
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-bold text-[#40916C] uppercase tracking-wider">
                1. What to Grow?
              </span>
              <span className="text-[10px] text-[#52796F] group-hover:text-[#2D6A4F] flex items-center">
                Compare All <ChevronRight className="w-3 h-3 ml-0.5" />
              </span>
            </div>

            <div className="flex flex-col justify-center items-center text-center my-2">
              <div className="w-16 h-16 bg-[#D8F3DC] rounded-full flex items-center justify-center mb-2 shadow-xs group-hover:scale-105 transition-transform">
                <span className="text-3xl">{cropEmoji}</span>
              </div>
              <h3 className="text-base font-bold text-[#1B4332]">{crop?.name || currentCropName}</h3>
              <p className="text-xs text-[#52796F] line-clamp-1">{crop?.soilCompatibility || 'Highly Compatible Soil'}</p>
            </div>
          </div>

          <div>
            <div className="w-full bg-[#F4F7F5] rounded-full h-2 mb-1.5 overflow-hidden">
              <div
                className="bg-[#2D6A4F] h-2 rounded-full transition-all duration-500"
                style={{ width: `${crop?.suitabilityScore || 92}%` }}
              />
            </div>
            <div className="flex justify-between items-center text-[10px] font-bold text-[#1A2E24]">
              <span>SOIL MATCH</span>
              <span className="text-[#2D6A4F]">{crop?.suitabilityScore || 92}% COMPATIBLE</span>
            </div>
          </div>
        </div>

        {/* 2. Where to Sell? */}
        <div
          id="dash-card-where-to-sell"
          onClick={() => onNavigate('/market')}
          className="bg-white p-4 rounded-xl shadow-xs border border-[#D8F3DC] flex flex-col justify-between cursor-pointer hover:border-[#2D6A4F] transition-all group"
        >
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-bold text-[#40916C] uppercase tracking-wider">
                2. Where to Sell?
              </span>
              <span className="text-[10px] text-[#52796F] group-hover:text-[#2D6A4F] flex items-center">
                Mandis <ChevronRight className="w-3 h-3 ml-0.5" />
              </span>
            </div>

            <div className="flex flex-col space-y-2 mt-2">
              <div className="p-2.5 bg-[#F4F7F5] border-l-3 border-[#2D6A4F] rounded">
                <p className="text-[9px] font-bold text-[#52796F] uppercase">TOP MANDI ARBITRAGE</p>
                <p className="text-xs font-bold text-[#1A2E24] line-clamp-1">{market?.marketName || `${profile.location} Market (12km)`}</p>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-[10px] text-gray-500">Rate: ₹{market?.currentPricePerQuintal || 2400}/qtl</span>
                  <span className="text-[11px] font-black text-[#2D6A4F]">
                    ₹{(market?.expectedNetReturn || 78000).toLocaleString('en-IN')} Net
                  </span>
                </div>
              </div>

              <div className="p-2 bg-white border-l-3 border-gray-200 rounded opacity-75">
                <p className="text-[9px] font-bold text-[#52796F] uppercase">MANDI PRICE BENCHMARK</p>
                <p className="text-xs font-bold text-gray-700">₹{market?.currentPricePerQuintal || 2400} / Quintal</p>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-[#D8F3DC] flex justify-between items-center text-[10px] text-[#52796F]">
            <span>Transport: ₹{(market?.transportCostPerQuintal || 60)}/qtl</span>
            <span className="font-bold text-[#2D6A4F]">{market?.demandStatus || 'High'} Demand</span>
          </div>
        </div>

        {/* 3. When to Sell? */}
        <div
          id="dash-card-when-to-sell"
          onClick={() => onNavigate('/selling')}
          className="bg-white p-4 rounded-xl shadow-xs border border-[#D8F3DC] flex flex-col justify-between cursor-pointer hover:border-[#2D6A4F] transition-all group"
        >
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-bold text-[#40916C] uppercase tracking-wider">
                3. When to Sell?
              </span>
              <span className="text-[10px] text-[#52796F] group-hover:text-[#2D6A4F] flex items-center">
                Forecast <ChevronRight className="w-3 h-3 ml-0.5" />
              </span>
            </div>

            <div className="flex flex-col justify-center items-center text-center my-1">
              <div className={`px-4 py-1.5 rounded-full font-black text-sm mb-1.5 border ${
                selling?.recommendedAction === 'SELL NOW'
                  ? 'bg-rose-50 text-rose-700 border-rose-200'
                  : 'bg-[#E9F5EB] text-[#2D6A4F] border-[#D8F3DC]'
              }`}>
                {selling?.recommendedAction || 'SELL NOW'}
              </div>
              <p className="text-[10px] text-[#52796F] leading-tight px-1 line-clamp-2">
                {selling?.reason || 'Prices predicted to adjust in next 7-14 days based on market arrivals.'}
              </p>

              {/* Price trend bars */}
              <div className="mt-3 w-full h-8 flex items-end gap-1 px-3">
                <div className="flex-1 bg-gray-200 h-1/2 rounded-t-xs" title="10d ago" />
                <div className="flex-1 bg-gray-200 h-2/3 rounded-t-xs" title="4d ago" />
                <div className="flex-1 bg-[#2D6A4F] h-full rounded-t-xs" title="Current Price" />
                <div className="flex-1 bg-gray-300 h-4/5 rounded-t-xs" title="In 7d" />
                <div className="flex-1 bg-gray-300 h-3/5 rounded-t-xs" title="In 14d" />
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-[#D8F3DC] flex justify-between items-center text-[10px] text-[#52796F]">
            <span>Confidence: {selling?.confidence || 88}%</span>
            <span className={`font-bold ${
              (selling?.predictedPriceIn7Days || 0) >= (selling?.currentPricePerQuintal || 0)
                ? 'text-emerald-700'
                : 'text-rose-600'
            }`}>
              {(selling?.predictedPriceIn7Days || 0) >= (selling?.currentPricePerQuintal || 0) ? '+' : ''}
              ₹{(selling?.predictedPriceIn7Days || 2200) - (selling?.currentPricePerQuintal || 2400)}/qtl in 7d
            </span>
          </div>
        </div>

        {/* 4. Profit Analysis */}
        <div
          id="dash-card-profit"
          onClick={() => onNavigate('/profit')}
          className="bg-white p-4 rounded-xl shadow-xs border border-[#D8F3DC] flex flex-col justify-between cursor-pointer hover:border-[#2D6A4F] transition-all group"
        >
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-bold text-[#40916C] uppercase tracking-wider">
                4. Profit Analysis
              </span>
              <span className="text-[10px] text-[#52796F] group-hover:text-[#2D6A4F] flex items-center">
                Financials <ChevronRight className="w-3 h-3 ml-0.5" />
              </span>
            </div>

            <div className="mb-2">
              <p className="text-[9px] text-[#52796F] uppercase">Est. Net Farm Profit</p>
              <p className="text-xl font-black text-[#2D6A4F]">
                ₹{(profit?.profit || 85000).toLocaleString('en-IN')}
              </p>
              <p className="text-[10px] text-[#2D6A4F] font-bold mt-0.5">
                Margin: {Math.round(profit?.profitMarginPercent || 80)}%
              </p>
            </div>

            <div className="space-y-1 text-[10px] bg-[#F4F7F5] p-2 rounded">
              <div className="flex justify-between text-gray-600">
                <span>Gross Revenue:</span>
                <span className="font-semibold">₹{(profit?.revenue || 105000).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Cultivation Costs:</span>
                <span className="font-semibold">₹{(profit?.totalCost || 20000).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-[#D8F3DC] flex justify-between items-center text-[10px] text-[#52796F]">
            <span>Break-even: {profit?.breakEvenYieldKg || 833} kg</span>
            <span className="font-bold text-[#2D6A4F]">ROI: {profit?.roiPercent || 425}%</span>
          </div>
        </div>
      </div>

      {/* 2 Deep Insight Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* 5. Risk Dashboard */}
        <div
          id="dash-card-risk"
          onClick={() => onNavigate('/risk')}
          className="bg-[#081C15] p-5 rounded-xl shadow-md flex flex-col justify-between relative overflow-hidden cursor-pointer hover:ring-2 hover:ring-[#40916C] transition-all group"
        >
          <div className="relative z-10">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-bold text-[#40916C] uppercase tracking-wider">
                5. Risk Dashboard • {currentCropName}
              </span>
              <span className="text-[10px] text-[#D8F3DC]/70 group-hover:text-white flex items-center">
                Full Assessment <ChevronRight className="w-3 h-3 ml-0.5" />
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 border-3 border-[#2D6A4F] bg-[#1B4332] rounded-full flex items-center justify-center text-white font-bold text-sm shadow-xs">
                    {risk?.overallRiskScore || 32}%
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">Overall Risk Index</p>
                    <p className="text-[10px] text-[#D8F3DC]/70">{risk?.overallRiskLevel || 'Low to Moderate'}</p>
                  </div>
                </div>

                <p className="text-[11px] text-[#D8F3DC]/80 leading-relaxed line-clamp-3">
                  {risk?.recommendations?.[0] || 'Soil health is strong. Follow the precision spray window to avoid chemical drift.'}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="bg-white/10 p-2 rounded flex justify-between items-center text-xs">
                  <span className="text-[10px] text-white">Weather Risk</span>
                  <span className="text-[10px] font-bold text-[#FFD60A]">{weather?.condition || 'Low Risk'}</span>
                </div>
                <div className="bg-white/10 p-2 rounded flex justify-between items-center text-xs">
                  <span className="text-[10px] text-white">Selling Timing</span>
                  <span className="text-[10px] font-bold text-[#40916C]">{selling?.recommendedAction || 'SELL NOW'}</span>
                </div>
                <div className="bg-white/10 p-2 rounded flex justify-between items-center text-xs">
                  <span className="text-[10px] text-white">Soil Compatibility</span>
                  <span className="text-[10px] font-bold text-[#40916C]">{crop?.suitabilityScore || 92}% Match</span>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute top-0 right-0 w-36 h-36 bg-[#2D6A4F]/20 blur-3xl rounded-full pointer-events-none" />
        </div>

        {/* 6. Waste-to-Value Opportunity */}
        <div
          id="dash-card-waste"
          onClick={() => onNavigate('/waste')}
          className="bg-white p-5 rounded-xl shadow-xs border border-[#D8F3DC] flex flex-col justify-between cursor-pointer hover:border-[#2D6A4F] transition-all group"
        >
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-bold text-[#40916C] uppercase tracking-wider">
                6. Waste-to-Value Opportunity • {currentCropName}
              </span>
              <span className="bg-[#D8F3DC] text-[#2D6A4F] text-[10px] px-2 py-0.5 rounded font-bold">
                CIRCULAR AGRI
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#F4F7F5] rounded-xl flex items-center justify-center shrink-0 border border-[#D8F3DC]">
                <span className="text-3xl">🔋</span>
              </div>
              <div className="flex-1">
                <h4 className="text-xs sm:text-sm font-bold text-[#1B4332]">
                  {waste?.recommendedUse ? `Convert ${currentCropName} Residue to ${waste.recommendedUse}` : `Convert ${currentCropName} Residue to Biomass Pellets`}
                </h4>
                <p className="text-xs text-[#52796F] mt-1 leading-snug line-clamp-2">
                  {waste?.processDescription || `Based on your ${profile.landArea || 2}-acre ${currentCropName.toLowerCase()} harvest, monetize stalks and plant biomass.`}
                </p>

                <div className="mt-3 flex gap-4">
                  <div>
                    <p className="text-[9px] text-gray-400 uppercase font-bold">Est. Additional Income</p>
                    <p className="text-base font-bold text-[#2D6A4F]">
                      +₹{(waste?.potentialValueInr || 4500).toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div className="border-l border-gray-200 pl-4">
                    <p className="text-[9px] text-gray-400 uppercase font-bold">Buyer Network</p>
                    <p className="text-xs sm:text-sm font-bold text-[#1B4332] line-clamp-1">
                      {waste?.buyerNetwork?.[0] || 'Bio-Energy & Organic Feed Works'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-[#D8F3DC] flex justify-between items-center text-[10px] text-[#52796F]">
            <span>CO2 Reduction: {waste?.co2ReductionKg || 540} kg</span>
            <span className="font-bold text-[#2D6A4F] flex items-center">
              View Buyers <ChevronRight className="w-3 h-3 ml-0.5" />
            </span>
          </div>
        </div>
      </div>

      {/* Interactive What-If Simulation Bar */}
      <div className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
          <div className="flex items-center space-x-2">
            <Sliders className="w-4 h-4 text-[#2D6A4F]" />
            <h3 className="text-xs font-bold text-[#1B4332] uppercase tracking-wider">
              {t.whatIfSimulator} • {currentCropName}
            </h3>
          </div>
          <span className="text-[10px] text-[#52796F]">
            Adjust acreage and yield to dynamically recalculate net profitability
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block text-[10px] font-bold text-[#52796F] uppercase mb-1">
              Farm Size: {simLandArea} Acres
            </label>
            <input
              type="range"
              min="0.5"
              max="15"
              step="0.5"
              value={simLandArea}
              onChange={(e) => setSimLandArea(parseFloat(e.target.value))}
              className="w-full accent-[#2D6A4F] cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-[#52796F] uppercase mb-1">
              Yield Multiplier: {Math.round(simYieldMultiplier * 100)}%
            </label>
            <input
              type="range"
              min="0.6"
              max="1.5"
              step="0.1"
              value={simYieldMultiplier}
              onChange={(e) => setSimYieldMultiplier(parseFloat(e.target.value))}
              className="w-full accent-[#2D6A4F] cursor-pointer"
            />
          </div>

          <div className="bg-[#E9F5EB] p-2 rounded-lg border border-[#D8F3DC] flex items-center justify-between">
            <div>
              <p className="text-[9px] uppercase font-bold text-[#52796F]">Simulated Net Profit</p>
              <p className="text-base font-black text-[#2D6A4F]">₹{simulatedNet.toLocaleString('en-IN')}</p>
            </div>
            <div className="text-right text-[10px] text-[#1B4332] font-semibold">
              <span>{simulatedYieldKg.toLocaleString('en-IN')} kg yield</span>
              <p className="text-[9px] text-gray-500">@ ₹{simulatedPriceQuintal}/qtl</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="flex flex-col sm:flex-row items-center justify-between border-t border-[#D8F3DC] pt-3 pb-2 text-[10px] font-bold text-[#52796F] gap-2">
        <div className="flex flex-wrap items-center gap-2 sm:gap-4 uppercase tracking-widest">
          <span>Explainable AI</span>
          <span>•</span>
          <span>Live Mandi & Weather Telemetry</span>
          <span>•</span>
          <span>Multilingual (EN/HI/TE)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#40916C] animate-pulse" />
          <span className="text-[#1B4332] uppercase tracking-wider">SYSTEM ONLINE • REAL-TIME SYNC</span>
        </div>
      </footer>
    </div>
  );
};
