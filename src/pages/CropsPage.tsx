import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, AlertTriangle, ArrowRight, Sparkles, Check, ChevronRight } from 'lucide-react';
import { CROPS_MASTER } from '../data/cropIntelligence';

interface CropsPageProps {
  onNavigate: (route: string) => void;
}

export const CropsPage: React.FC<CropsPageProps> = ({ onNavigate }) => {
  const { advisorData, profile, t, changeCrop, loadingAdvisor } = useApp();
  
  const currentActiveCropName = advisorData?.crop_recommendation?.topCrop?.name || profile.currentCrop || 'Tomato';
  const [selectedCropKey, setSelectedCropKey] = useState<string>(() => {
    for (const key of Object.keys(CROPS_MASTER)) {
      if (currentActiveCropName.toLowerCase().includes(key.toLowerCase()) || key.toLowerCase().includes(currentActiveCropName.toLowerCase())) {
        return key;
      }
    }
    return 'Tomato';
  });

  const [settingActive, setSettingActive] = useState(false);

  const allCrops = Object.values(CROPS_MASTER);
  const selectedCrop = CROPS_MASTER[selectedCropKey] || allCrops[0];

  const handleSetActiveCrop = async (cropName: string) => {
    setSettingActive(true);
    try {
      await changeCrop(cropName);
    } finally {
      setSettingActive(false);
    }
  };

  const isCurrentActive = currentActiveCropName.toLowerCase().includes(selectedCrop.name.toLowerCase()) || 
                          selectedCrop.name.toLowerCase().includes(currentActiveCropName.toLowerCase());

  return (
    <div className="flex-1 flex flex-col p-4 sm:p-6 bg-[#F4F7F5] text-[#1A2E24] overflow-y-auto space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs">
        <div>
          <span className="text-[10px] font-bold text-[#40916C] uppercase tracking-wider">Pillar 1 Intelligence</span>
          <h1 className="text-lg font-bold text-[#081C15]">What to Grow: Crop Suitability & Optimization</h1>
          <p className="text-xs text-[#52796F]">
            Evaluated for {profile.location}, {profile.state} • {profile.soilType} Soil • {profile.landArea || 2} Acres
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('/advisor')}
            className="bg-[#F4F7F5] border border-[#D8F3DC] text-[#1B4332] text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-[#E9F5EB] transition-colors cursor-pointer"
          >
            Adjust Soil / Land
          </button>
          <button
            onClick={() => onNavigate('/')}
            className="bg-[#2D6A4F] text-white text-xs font-bold px-3.5 py-1.5 rounded-lg hover:bg-[#1B4332] transition-colors cursor-pointer flex items-center gap-1"
          >
            <span>Back to Dashboard</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2.5">
        {allCrops.map((c) => {
          const isSelected = selectedCropKey === c.name;
          const isActiveOnFarm = currentActiveCropName.toLowerCase().includes(c.name.toLowerCase()) || c.name.toLowerCase().includes(currentActiveCropName.toLowerCase());
          const soilScore = c.suitabilityScoreBySoil[profile.soilType?.toLowerCase() || 'loamy'] || 85;

          return (
            <div
              key={c.name}
              onClick={() => setSelectedCropKey(c.name)}
              className={`p-3 rounded-xl border cursor-pointer transition-all flex flex-col justify-between relative ${
                isSelected
                  ? 'bg-white border-[#2D6A4F] ring-2 ring-[#2D6A4F]/30 shadow-xs'
                  : 'bg-white/90 border-[#D8F3DC] hover:border-[#40916C]'
              }`}
            >
              {isActiveOnFarm && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#2D6A4F] text-white text-[8px] font-black px-1.5 py-0.5 rounded-full shadow-xs">
                  ACTIVE
                </span>
              )}

              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-2xl">{c.emoji}</span>
                  <span className="text-[10px] font-black bg-[#E9F5EB] text-[#2D6A4F] px-1.5 py-0.5 rounded">
                    {soilScore}%
                  </span>
                </div>
                <h3 className="text-xs font-bold text-[#1B4332] line-clamp-1">{c.name}</h3>
                <p className="text-[9px] text-[#52796F] line-clamp-1">{c.localName.split('/')[0]}</p>
              </div>

              <div className="mt-2.5 pt-2 border-t border-[#D8F3DC] text-[10px] space-y-0.5">
                <div className="flex justify-between">
                  <span className="text-gray-500">Mandi:</span>
                  <span className="font-bold text-[#1A2E24]">₹{c.mandiPricePerQuintal}/q</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Signal:</span>
                  <span className={`font-bold ${c.recommendedAction === 'SELL NOW' ? 'text-rose-600' : 'text-emerald-700'}`}>
                    {c.recommendedAction}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Deep Detail Card */}
      <div className="bg-white p-5 rounded-xl border border-[#D8F3DC] shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-[#D8F3DC] pb-4">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 bg-[#D8F3DC] rounded-xl flex items-center justify-center text-3xl font-bold shrink-0">
              {selectedCrop.emoji}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-[#1B4332]">{selectedCrop.name}</h2>
                <span className="text-xs text-[#52796F] font-semibold">({selectedCrop.localName})</span>
                {isCurrentActive && (
                  <span className="bg-[#2D6A4F] text-white text-[10px] font-bold px-2 py-0.5 rounded">
                    Selected Main Crop
                  </span>
                )}
              </div>
              <p className="text-xs text-[#52796F] mt-0.5">
                Category: {selectedCrop.category} • Season: {selectedCrop.suitableSeason} • Duration: {selectedCrop.growingPeriodDays} Days
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            <div className="text-left sm:text-right">
              <span className="text-[10px] text-[#52796F] uppercase font-bold">Est. Total Harvest</span>
              <p className="text-base font-black text-[#2D6A4F]">
                {(selectedCrop.expectedYieldKgPerAcre * (profile.landArea || 2)).toLocaleString('en-IN')} kg
              </p>
            </div>

            <button
              id="set-active-crop-btn"
              onClick={() => handleSetActiveCrop(selectedCrop.name)}
              disabled={settingActive || isCurrentActive}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs ${
                isCurrentActive
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 cursor-default'
                  : 'bg-[#2D6A4F] hover:bg-[#1B4332] text-white'
              }`}
            >
              {isCurrentActive ? (
                <>
                  <Check className="w-4 h-4 text-emerald-700" />
                  <span>Current Dashboard Crop</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-[#D8F3DC]" />
                  <span>{settingActive ? 'Updating Farm Model...' : `Set as Active Crop & Run Model`}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Why it matches */}
        <div>
          <h4 className="text-xs font-bold text-[#1B4332] uppercase tracking-wider mb-2.5">
            Agronomic & Economic Suitability:
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {selectedCrop.reasons.map((r, i) => (
              <div key={i} className="flex items-start gap-2 bg-[#F4F7F5] p-3 rounded-lg text-xs">
                <CheckCircle2 className="w-4 h-4 text-[#2D6A4F] shrink-0 mt-0.5" />
                <span className="text-[#1A2E24] leading-relaxed">{r}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Precision Field Tips */}
        <div>
          <h4 className="text-xs font-bold text-[#1B4332] uppercase tracking-wider mb-2.5">
            Field Advisory & Best Practices:
          </h4>
          <div className="space-y-2">
            {selectedCrop.tips.map((tip, i) => (
              <div key={i} className="p-3 bg-[#E9F5EB] border-l-3 border-[#2D6A4F] rounded text-xs text-[#1B4332] leading-relaxed">
                💡 {tip}
              </div>
            ))}
          </div>
        </div>

        {/* Key Pests & Disease Surveillance */}
        <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-lg text-xs flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-amber-900">Key Pathogen & Pest Surveillance: </span>
            <span className="text-amber-800">{selectedCrop.pestsAndDiseases}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
