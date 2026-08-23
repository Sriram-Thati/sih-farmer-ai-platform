import React from 'react';
import { useApp } from '../context/AppContext';
import { DEMO_WASTE_RECOMMENDATION } from '../data/demoData';
import { Recycle, DollarSign, Leaf, Users, CheckCircle2, ArrowRight } from 'lucide-react';

interface WastePageProps {
  onNavigate: (route: string) => void;
}

export const WastePage: React.FC<WastePageProps> = ({ onNavigate }) => {
  const { advisorData, profile } = useApp();
  const waste = advisorData?.waste_recommendation || DEMO_WASTE_RECOMMENDATION;

  const potentialIncome = waste.potentialValueInr || 4500;
  const residueTonnes = ((waste.estimatedResidueQuantityKg || 1200) / 1000).toFixed(1);

  return (
    <div className="flex-1 flex flex-col p-4 sm:p-6 bg-[#F4F7F5] text-[#1A2E24] overflow-y-auto space-y-4">
      {/* Header */}
      <div className="bg-white p-4 rounded-xl border border-[#D8F3DC] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <span className="text-[10px] font-bold text-[#40916C] uppercase tracking-wider">Pillar 6 Intelligence</span>
          <h1 className="text-lg font-bold text-[#081C15]">Waste-to-Value: Circular Bio-Economy</h1>
        </div>
        <span className="bg-[#E9F5EB] text-[#2D6A4F] text-xs font-bold px-2.5 py-1 rounded border border-[#D8F3DC]">
          Zero Burning Policy
        </span>
      </div>

      {/* Hero Opportunity Card (From Design HTML) */}
      <div className="bg-white p-5 rounded-xl border border-[#D8F3DC] shadow-xs flex flex-col md:flex-row gap-6 items-center">
        <div className="w-24 h-24 bg-[#F4F7F5] rounded-2xl flex items-center justify-center text-4xl shrink-0 border border-[#D8F3DC]">
          🔋
        </div>

        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase text-[#40916C] tracking-wider">Opportunity</span>
            <span className="bg-[#D8F3DC] text-[#2D6A4F] text-[10px] px-2 py-0.5 rounded font-bold">
              NEW INSIGHT
            </span>
          </div>

          <h2 className="text-base font-bold text-[#1B4332]">
            Convert Tomato Crop Residue to Biomass Pellets
          </h2>
          <p className="text-xs text-[#52796F] leading-relaxed">
            Based on your {profile.landArea || 2}-acre tomato harvest, you can generate approximately {residueTonnes} tons of agricultural residue instead of burning or discarding it.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
            <div>
              <p className="text-[10px] text-gray-400 uppercase font-bold">Est. Additional Income</p>
              <p className="text-xl font-bold text-[#2D6A4F]">+₹{potentialIncome.toLocaleString('en-IN')}</p>
            </div>
            <div className="border-l border-gray-200 pl-4">
              <p className="text-[10px] text-gray-400 uppercase font-bold">Verified Partner Buyer</p>
              <p className="text-base font-bold text-[#1B4332]">Guntur BioPower</p>
            </div>
            <div className="border-l border-gray-200 pl-4 hidden sm:block">
              <p className="text-[10px] text-gray-400 uppercase font-bold">Carbon Offset</p>
              <p className="text-base font-bold text-[#2D6A4F]">{waste.co2ReductionKg || 540} kg CO2</p>
            </div>
          </div>
        </div>
      </div>

      {/* Verified Buyer Directory */}
      <div className="bg-white p-5 rounded-xl border border-[#D8F3DC] shadow-xs">
        <h3 className="text-xs font-bold text-[#1B4332] uppercase tracking-wider mb-3">
          Verified Regional Bio-Pellet & Organic Compost Aggregators
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {waste.buyerNetwork.map((buyer, idx) => (
            <div key={idx} className="bg-[#F4F7F5] p-3.5 rounded-xl border border-[#D8F3DC] flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <h4 className="text-xs font-bold text-[#1B4332]">{buyer}</h4>
                  <span className="text-[9px] font-bold text-[#2D6A4F] bg-[#E9F5EB] px-1.5 py-0.5 rounded">
                    Active
                  </span>
                </div>
                <p className="text-[11px] text-[#52796F]">Procures dry stalks & vegetative biomass @ ₹3.75/kg</p>
              </div>

              <div className="mt-3 pt-2 border-t border-[#D8F3DC] flex justify-between items-center text-[10px]">
                <span className="text-gray-500">Free pickup over 1 ton</span>
                <span className="font-bold text-[#2D6A4F]">Connect</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
