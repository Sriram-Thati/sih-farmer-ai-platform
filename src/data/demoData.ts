import {
  CropSuitability,
  MarketPriceOption,
  SellingPrediction,
  ProfitEstimation,
  RiskAnalysis,
  WeatherData,
  WasteRecommendation,
  RecommendationExplanation,
  SmartAlert,
  FarmerHistoryRecord
} from '../types';

export const DEMO_CROPS_DATABASE: Record<string, CropSuitability> = {
  "Tomato": {
    name: "Tomato",
    localName: "టమోటా / टमाटर",
    suitabilityScore: 92,
    expectedYieldKgPerAcre: 8500,
    expectedProfitPerAcre: 85000,
    marketDemand: "High",
    riskLevel: "Medium",
    suitableSeason: "Kharif & Rabi (Aug - Feb)",
    soilCompatibility: "Highly Compatible (Loam pH 6.0-7.5)",
    waterRequirement: "Medium",
    growingPeriodDays: 90,
    reasons: [
      "Optimal soil pH and well-draining loam structure",
      "High regional wholesale mandi demand index (88/100)",
      "Strong net margin with upward price trajectory",
      "Low susceptibility to pest surge in current humidity window"
    ],
    tips: [
      "Use drip irrigation with mulching sheets to preserve 35% moisture.",
      "Install pheromone traps 15 days after transplanting."
    ]
  },
  "Cotton": {
    name: "Cotton",
    localName: "పత్తి / कपास",
    suitabilityScore: 88,
    expectedYieldKgPerAcre: 1200,
    expectedProfitPerAcre: 64000,
    marketDemand: "High",
    riskLevel: "Medium",
    suitableSeason: "Kharif (June - Dec)",
    soilCompatibility: "Deep black clay & alluvial soils",
    waterRequirement: "Medium",
    growingPeriodDays: 160,
    reasons: [
      "Strong MSP benchmark guarantee and competitive private ginning mills",
      "High biomass byproduct value (stalks can be sold for bio-pellet conversion)",
      "Ideal temperature range (25°C - 35°C) forecasted"
    ],
    tips: [
      "Maintain spacing of 90cm x 60cm for optimum aeration.",
      "Spray 2% DAP during square formation for boll retention."
    ]
  },
  "Chilli": {
    name: "Chilli",
    localName: "మిర్చి / मिर्च",
    suitabilityScore: 90,
    expectedYieldKgPerAcre: 2400,
    expectedProfitPerAcre: 115000,
    marketDemand: "High",
    riskLevel: "High",
    suitableSeason: "Kharif & Late Kharif",
    soilCompatibility: "Rich sandy loam with good aeration",
    waterRequirement: "Medium",
    growingPeriodDays: 150,
    reasons: [
      "Top export grade price surge recorded in Guntur & Khammam mandis",
      "High capsanthin content favorable in current weather profile",
      "High revenue-to-acre ratio"
    ],
    tips: [
      "Use yellow and blue sticky traps against thrips.",
      "Ensure raised beds to prevent damping-off."
    ]
  },
  "Paddy / Rice": {
    name: "Paddy (Rice)",
    localName: "వరి / धान",
    suitabilityScore: 82,
    expectedYieldKgPerAcre: 2800,
    expectedProfitPerAcre: 48000,
    marketDemand: "Medium",
    riskLevel: "Low",
    suitableSeason: "Kharif & Rabi",
    soilCompatibility: "Heavy clayey & alluvial water-retentive soils",
    waterRequirement: "High",
    growingPeriodDays: 125,
    reasons: [
      "Government procurement guaranteed at official MSP",
      "Low market price fluctuation risk",
      "Paddy straw generates immediate livestock feed revenue"
    ],
    tips: [
      "Adopt Alternate Wetting and Drying (AWD) to save 25% water.",
      "Apply Zinc Sulphate during basal soil preparation."
    ]
  },
  "Maize / Corn": {
    name: "Maize (Corn)",
    localName: "మొక్కజొన్న / मक्का",
    suitabilityScore: 86,
    expectedYieldKgPerAcre: 3400,
    expectedProfitPerAcre: 52000,
    marketDemand: "High",
    riskLevel: "Low",
    suitableSeason: "Kharif, Rabi & Spring",
    soilCompatibility: "Fertile loam to silt loam",
    waterRequirement: "Medium",
    growingPeriodDays: 105,
    reasons: [
      "Rising industrial demand from poultry feed and starch units",
      "Resilient to moderate dry spells",
      "Short duration allows efficient crop rotation"
    ],
    tips: [
      "Watch for Fall Armyworm with neem oil spray.",
      "Earthing-up at 30 days prevents lodging."
    ]
  }
};

export const DEMO_MARKETS_DATA: Record<string, MarketPriceOption[]> = {
  "Guntur": [
    {
      marketName: "Guntur Market (12km)",
      distanceKm: 12,
      currentPricePerQuintal: 2400,
      transportCostPerQuintal: 60,
      expectedGrossRevenue: 80000,
      transportTotalCost: 2000,
      expectedNetReturn: 78000,
      demandStatus: "Very High",
      rating: 4.8,
      isRecommended: true,
      transitTimeHours: 0.5,
      verifiedStatus: "Live Data"
    },
    {
      marketName: "Vijayawada (48km)",
      distanceKm: 48,
      currentPricePerQuintal: 2550,
      transportCostPerQuintal: 190,
      expectedGrossRevenue: 85000,
      transportTotalCost: 9500,
      expectedNetReturn: 75500,
      demandStatus: "High",
      rating: 4.6,
      isRecommended: false,
      transitTimeHours: 1.4,
      verifiedStatus: "Demo Data"
    },
    {
      marketName: "Tenali Market (25km)",
      distanceKm: 25,
      currentPricePerQuintal: 2350,
      transportCostPerQuintal: 100,
      expectedGrossRevenue: 78000,
      transportTotalCost: 4000,
      expectedNetReturn: 74000,
      demandStatus: "Moderate",
      rating: 4.2,
      isRecommended: false,
      transitTimeHours: 0.8,
      verifiedStatus: "Demo Data"
    }
  ]
};

export const DEMO_WEATHER_DATA: WeatherData = {
  location: "Guntur, Andhra Pradesh",
  temperature: 24,
  humidity: 70,
  rainfallExpectedMm: 3.5,
  windSpeedKmh: 12,
  condition: "Partly Cloudy",
  dataSource: "Live Data",
  forecastDays: [
    { day: "Today", tempMax: 26, tempMin: 21, condition: "Partly Cloudy", rainProb: 20, icon: "cloud-sun" },
    { day: "Tomorrow", tempMax: 25, tempMin: 20, condition: "Light Rain Expected", rainProb: 65, icon: "cloud-rain" },
    { day: "Day 3", tempMax: 27, tempMin: 21, condition: "Sunny", rainProb: 10, icon: "sun" },
    { day: "Day 4", tempMax: 28, tempMin: 22, condition: "Clear Sky", rainProb: 5, icon: "sun" },
    { day: "Day 5", tempMax: 27, tempMin: 21, condition: "Partly Cloudy", rainProb: 15, icon: "cloud-sun" }
  ],
  alerts: [
    "24°C • Light Rain Expected for Friday. Keep field drainage channels clear.",
    "Optimal morning window for foliar nutrient sprays between 07:00 AM - 10:30 AM."
  ]
};

export const DEMO_SELLING_PREDICTION: SellingPrediction = {
  crop: "Tomato",
  currentPricePerQuintal: 2400,
  predictedPriceIn7Days: 2200,
  predictedPriceIn14Days: 2100,
  priceTrend: "Falling",
  confidence: 88,
  recommendedAction: "SELL NOW",
  bestSellingWindow: "Sell within 24-48 Hours (Peak Mandi Window)",
  reason: "Prices predicted to drop by 8% next week due to excess arrivals from neighboring southern districts.",
  potentialGainOrLossPerQuintal: -200,
  priceHistory: [
    { date: "10 Days Ago", price: 2100, type: "actual" },
    { date: "7 Days Ago", price: 2250, type: "actual" },
    { date: "4 Days Ago", price: 2350, type: "actual" },
    { date: "Yesterday", price: 2390, type: "actual" },
    { date: "Today", price: 2400, type: "actual" },
    { date: "+3 Days", price: 2320, type: "forecast" },
    { date: "+7 Days", price: 2200, type: "forecast" },
    { date: "+14 Days", price: 2100, type: "forecast" }
  ]
};

export const DEMO_PROFIT_ESTIMATION: ProfitEstimation = {
  revenue: 105000,
  costs: {
    seedCost: 6000,
    fertilizerCost: 6000,
    laborCost: 5000,
    irrigationCost: 1500,
    transportationCost: 1500,
    pestControlCost: 0,
    otherCosts: 0
  },
  totalCost: 20000,
  profit: 85000,
  profitMarginPercent: 80.95,
  breakEvenYieldKg: 833,
  roiPercent: 425
};

export const DEMO_RISK_ANALYSIS: RiskAnalysis = {
  overallRiskScore: 32,
  overallRiskLevel: "Low",
  weatherRisk: {
    score: 45,
    level: "Medium",
    reason: "Weather alert for Friday; minor rain expected but shouldn't impact harvest.",
    mitigation: "Ensure furrow drainage is clear."
  },
  priceRisk: {
    score: 28,
    level: "Low",
    reason: "Price Volatility: Stable current band with immediate selling advantage.",
    mitigation: "Lock in transport slot today."
  },
  demandRisk: {
    score: 20,
    level: "Low",
    reason: "Retail urban demand is strong.",
    mitigation: "Grade produce into Grade A and B."
  },
  cropRisk: {
    score: 30,
    level: "Low",
    reason: "Minor pests reported in neighboring farms. Soil health is excellent.",
    mitigation: "Apply preventive bio-pesticide spray."
  },
  recommendations: [
    "Harvest mature fruits today to sell ahead of the Friday rain alert.",
    "Use standard plastic crates to prevent bruising in transport.",
    "Enroll in PMFBY crop insurance for baseline coverage."
  ]
};

export const DEMO_WASTE_RECOMMENDATION: WasteRecommendation = {
  crop: "Tomato & Plant Residue",
  estimatedResidueQuantityKg: 1200,
  recommendedUse: "Biomass Pellets",
  potentialValueInr: 4500,
  processDescription: "Based on your 2-acre tomato harvest, you can generate 1.2 tons of residue for biomass pellets or compost.",
  buyerNetwork: ["Guntur BioPower", "Andhra Organic Grower Federation", "Green Energy BioPellet Works"],
  co2ReductionKg: 540,
  environmentalBenefit: "Prevents burning of 1.2 tons of biomass and sequesters 540kg CO2."
};

export const DEMO_EXPLANATION: RecommendationExplanation = {
  crop: "Tomato",
  factors: [
    { name: "Soil Suitability", score: 92, status: "Highly Compatible", impact: "Positive" },
    { name: "Water Availability", score: 85, status: "Optimal for Drip", impact: "Positive" },
    { name: "Market Demand", score: 90, status: "High Wholesale Demand", impact: "Positive" },
    { name: "Net Profitability", score: 88, status: "High ROI (₹85k)", impact: "Positive" },
    { name: "Risk Index", score: 32, status: "Low to Moderate", impact: "Positive" }
  ],
  executiveSummary: "Tomato is recommended as #1 because your loamy soil and local Guntur market net return (₹78,000) yield high profitability (₹85,000 net) with manageable 32% risk.",
  farmerFriendlyMessage: "మీ నేల మరియు ప్రస్తుత మార్కెట్ ధరలను బట్టి టమోటా సాగు మీకు అత్యధిక లాభాన్ని ఇస్తుంది. ధరలు తగ్గకముందే విక్రయించడం మంచిది.",
  actionItems: [
    "Step 1: Procure certified hybrid tomato seeds.",
    "Step 2: Harvest in dry morning hours.",
    "Step 3: Sell directly at Guntur Market (12km) for best net return.",
    "Step 4: Partner with Guntur BioPower to monetize 1.2 tons crop residue (+₹4,500)."
  ]
};

export const DEMO_ALERTS: SmartAlert[] = [
  {
    id: "alt-1",
    farmer_id: "F001",
    title: "Weather Alert: Light Rain Friday",
    category: "weather",
    severity: "warning",
    message: "24°C • Light Rain Expected. Harvest and secure drainage beforehand.",
    timestamp: "1 hour ago",
    isRead: false
  },
  {
    id: "alt-2",
    farmer_id: "F001",
    title: "Selling Signal: SELL NOW",
    category: "price",
    severity: "success",
    message: "Guntur Market rate at ₹2,400/qtl. Sell now before projected 8% arrival drop.",
    timestamp: "3 hours ago",
    isRead: false
  },
  {
    id: "alt-3",
    farmer_id: "F001",
    title: "Waste-to-Value Opportunity",
    category: "crop",
    severity: "info",
    message: "Guntur BioPower is offering +₹4,500 for 1.2 tons tomato plant residue.",
    timestamp: "1 day ago",
    isRead: true
  }
];

export const DEMO_FARMER_HISTORY: FarmerHistoryRecord[] = [
  {
    id: "hist-1",
    farmer_id: "F001",
    date: "2025-11-15",
    crop: "Tomato",
    location: "Guntur",
    landArea: 2,
    quantityKg: 8000,
    sellingDecision: "SELL NOW",
    chosenMarket: "Guntur Market",
    expectedProfit: 85000,
    actualProfit: 87500,
    riskScore: 32,
    outcomeStatus: "Completed"
  },
  {
    id: "hist-2",
    farmer_id: "F001",
    date: "2025-06-20",
    crop: "Chilli",
    location: "Guntur",
    landArea: 1.5,
    quantityKg: 3100,
    sellingDecision: "SELL NOW",
    chosenMarket: "Guntur Chilli Yard",
    expectedProfit: 115000,
    actualProfit: 121000,
    riskScore: 40,
    outcomeStatus: "Completed"
  }
];
