import {
  AdvisorInput,
  AdvisorCombinedResponse,
  FarmerProfile,
  SellingPrediction,
  ProfitEstimation,
  RiskAnalysis,
  WeatherData,
  WasteRecommendation,
  SmartAlert,
  FarmerHistoryRecord,
  Language
} from '../types';

export async function fetchAdvisorDecision(input: AdvisorInput): Promise<AdvisorCombinedResponse> {
  const res = await fetch('/api/advisor', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input)
  });
  if (!res.ok) {
    throw new Error('Failed to compute AI advisor report');
  }
  return res.json();
}

export async function fetchCropRecommendation(soil: string, water: string, area: number, crop: string) {
  const res = await fetch('/api/crop/recommend', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ soil_type: soil, water_availability: water, land_area: area, crop })
  });
  return res.json();
}

export async function fetchMarketRecommendations(crop: string, location: string, quantity: number) {
  const res = await fetch('/api/market/recommend', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ crop, location, quantity })
  });
  return res.json();
}

export async function fetchSellingPrediction(crop: string, currentPrice: number): Promise<SellingPrediction> {
  const res = await fetch('/api/selling/predict', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ crop, currentPrice })
  });
  return res.json();
}

export async function calculateProfitSimulation(params: {
  landArea: number;
  expectedQuantity: number;
  pricePerQuintal: number;
  seedCostAdjustment?: number;
  fertilizerCostAdjustment?: number;
  laborCostAdjustment?: number;
  transportCostAdjustment?: number;
}): Promise<ProfitEstimation> {
  const res = await fetch('/api/profit/simulate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params)
  });
  return res.json();
}

export async function fetchRiskAnalysis(crop: string, water: string): Promise<RiskAnalysis> {
  const res = await fetch('/api/risk/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ crop, water })
  });
  return res.json();
}

export async function fetchWeather(location: string): Promise<WeatherData> {
  const res = await fetch(`/api/weather/current/${encodeURIComponent(location)}`);
  return res.json();
}

export async function fetchWasteRecommendation(crop: string, quantity: number, landArea: number): Promise<WasteRecommendation> {
  const res = await fetch('/api/waste/recommend', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ crop, quantity, landArea })
  });
  return res.json();
}

export async function fetchFarmerHistory(farmerId: string): Promise<FarmerHistoryRecord[]> {
  const res = await fetch(`/api/farmer/${farmerId}/history`);
  return res.json();
}

export async function fetchAlerts(farmerId: string): Promise<SmartAlert[]> {
  const res = await fetch(`/api/alerts/${farmerId}`);
  return res.json();
}

export async function sendChatMessage(message: string, context: any, language: Language = 'en'): Promise<string> {
  const res = await fetch('/api/assistant/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, context, language })
  });
  const data = await res.json();
  return data.reply || "Analysis recorded.";
}
