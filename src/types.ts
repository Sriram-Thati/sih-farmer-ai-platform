export type Language = 'en' | 'te' | 'hi';

export interface FarmerProfile {
  id?: string;
  userId: string;
  name: string;
  phone: string;
  location: string;
  district: string;
  state: string;
  landArea: number; // in acres
  soilType: 'alluvial' | 'black' | 'red' | 'loamy' | 'sandy' | 'clay';
  waterAvailability: 'high' | 'medium' | 'low';
  preferredLanguage: Language;
  currentCrop?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AdvisorInput {
  farmer_id: string;
  location: string;
  land_area: number;
  soil_type: string;
  water_availability: 'high' | 'medium' | 'low';
  crop: string;
  expected_quantity: number; // kg
  season?: 'Kharif' | 'Rabi' | 'Zaid' | 'Annual';
  language: Language;
  district?: string;
  state?: string;
}

export interface CropSuitability {
  name: string;
  localName?: string;
  suitabilityScore: number; // 0 - 100
  expectedYieldKgPerAcre: number;
  expectedProfitPerAcre: number;
  marketDemand: 'High' | 'Medium' | 'Low';
  riskLevel: 'Low' | 'Medium' | 'High';
  suitableSeason: string;
  soilCompatibility: string;
  waterRequirement: 'High' | 'Medium' | 'Low';
  growingPeriodDays: number;
  reasons: string[];
  tips: string[];
}

export interface MarketPriceOption {
  marketName: string;
  distanceKm: number;
  currentPricePerQuintal: number; // ₹ per 100kg
  transportCostPerQuintal: number;
  expectedGrossRevenue: number;
  transportTotalCost: number;
  expectedNetReturn: number;
  demandStatus: 'Very High' | 'High' | 'Moderate' | 'Low';
  rating: number;
  isRecommended: boolean;
  transitTimeHours: number;
  verifiedStatus: 'Live Data' | 'Estimated' | 'Demo Data';
}

export interface SellingPrediction {
  crop: string;
  currentPricePerQuintal: number;
  predictedPriceIn7Days: number;
  predictedPriceIn14Days: number;
  priceTrend: 'Rising' | 'Falling' | 'Stable';
  confidence: number; // 0 - 100%
  recommendedAction: 'SELL NOW' | 'WAIT';
  bestSellingWindow: string;
  reason: string;
  potentialGainOrLossPerQuintal: number;
  priceHistory: { date: string; price: number; type?: 'actual' | 'forecast' }[];
}

export interface ProfitEstimation {
  revenue: number;
  costs: {
    seedCost: number;
    fertilizerCost: number;
    laborCost: number;
    irrigationCost: number;
    transportationCost: number;
    pestControlCost: number;
    otherCosts: number;
  };
  totalCost: number;
  profit: number;
  profitMarginPercent: number;
  breakEvenYieldKg: number;
  roiPercent: number;
}

export interface RiskAnalysis {
  overallRiskScore: number; // 0 - 100
  overallRiskLevel: 'Low' | 'Medium' | 'High';
  weatherRisk: { score: number; level: 'Low' | 'Medium' | 'High'; reason: string; mitigation: string };
  priceRisk: { score: number; level: 'Low' | 'Medium' | 'High'; reason: string; mitigation: string };
  demandRisk: { score: number; level: 'Low' | 'Medium' | 'High'; reason: string; mitigation: string };
  cropRisk: { score: number; level: 'Low' | 'Medium' | 'High'; reason: string; mitigation: string };
  recommendations: string[];
}

export interface WeatherData {
  location: string;
  temperature: number; // in °C
  humidity: number; // in %
  rainfallExpectedMm: number;
  windSpeedKmh: number;
  condition: 'Sunny' | 'Partly Cloudy' | 'Rainy' | 'Thunderstorm' | 'Overcast';
  forecastDays: {
    day: string;
    tempMax: number;
    tempMin: number;
    condition: string;
    rainProb: number;
    icon: string;
  }[];
  alerts: string[];
  dataSource: 'Demo Data' | 'Live Data';
}

export interface WasteRecommendation {
  crop: string;
  estimatedResidueQuantityKg: number;
  recommendedUse: 'Bio-Compost' | 'Biomass Pellets' | 'Mushroom Cultivation' | 'Biochar / Soil Conditioner' | 'Animal Fodder Enrichment';
  potentialValueInr: number;
  processDescription: string;
  buyerNetwork: string[];
  co2ReductionKg: number;
  environmentalBenefit: string;
}

export interface RecommendationExplanation {
  crop: string;
  factors: {
    name: string;
    score: number;
    status: string;
    impact: 'Positive' | 'Neutral' | 'Attention Needed';
  }[];
  executiveSummary: string;
  farmerFriendlyMessage: string;
  actionItems: string[];
}

export interface SmartAlert {
  id: string;
  farmer_id: string;
  title: string;
  category: 'price' | 'weather' | 'crop' | 'general';
  severity: 'info' | 'warning' | 'critical' | 'success';
  message: string;
  timestamp: string;
  isRead: boolean;
  actionUrl?: string;
}

export interface AdvisorCombinedResponse {
  crop_recommendation: {
    topCrop: CropSuitability;
    alternatives: CropSuitability[];
  };
  market_recommendation: {
    bestMarket: MarketPriceOption;
    allMarkets: MarketPriceOption[];
    historicalTrends: { month: string; price: number }[];
  };
  selling_prediction: SellingPrediction;
  profit_estimation: ProfitEstimation;
  risk_analysis: RiskAnalysis;
  weather: WeatherData;
  waste_recommendation: WasteRecommendation;
  explanation: RecommendationExplanation;
  alerts: SmartAlert[];
  language: Language;
}

export interface FarmerHistoryRecord {
  id: string;
  farmer_id: string;
  date: string;
  crop: string;
  location: string;
  landArea: number;
  quantityKg: number;
  sellingDecision: 'SELL NOW' | 'WAIT';
  chosenMarket: string;
  expectedProfit: number;
  actualProfit?: number;
  riskScore: number;
  outcomeStatus: 'Completed' | 'In Progress' | 'Archived';
}
