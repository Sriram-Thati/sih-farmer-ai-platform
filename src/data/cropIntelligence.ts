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

export interface CropMasterData {
  name: string;
  localName: string;
  emoji: string;
  category: 'Vegetable' | 'Cash Crop' | 'Spice' | 'Cereal' | 'Pulse' | 'Oilseed';
  suitabilityScoreBySoil: Record<string, number>;
  expectedYieldKgPerAcre: number;
  mandiPricePerQuintal: number;
  priceTrend: 'Rising' | 'Falling' | 'Stable';
  predictedPrice7Days: number;
  predictedPrice14Days: number;
  sellingConfidence: number;
  recommendedAction: 'SELL NOW' | 'WAIT';
  bestSellingWindow: string;
  sellingReason: string;
  growingPeriodDays: number;
  suitableSeason: string;
  soilCompatibility: string;
  waterRequirement: 'High' | 'Medium' | 'Low';
  costsPerAcre: {
    seed: number;
    fertilizer: number;
    labor: number;
    irrigation: number;
    transportPerQuintal: number;
  };
  reasons: string[];
  tips: string[];
  pestsAndDiseases: string;
  wasteDetails: {
    wasteKgPerAcre: number;
    recommendedUse: 'Bio-Compost' | 'Biomass Pellets' | 'Mushroom Cultivation' | 'Biochar / Soil Conditioner' | 'Animal Fodder Enrichment';
    pricePerKg: number;
    processDescription: string;
    buyerNetwork: string[];
    co2PerKg: number;
  };
  mandiOffsets: { name: string; distKm: number; priceOffset: number; transport: number }[];
}

export const CROPS_MASTER: Record<string, CropMasterData> = {
  "Tomato": {
    name: "Tomato",
    localName: "టమోటా / टमाटर",
    emoji: "🍅",
    category: "Vegetable",
    suitabilityScoreBySoil: {
      loamy: 94,
      red: 88,
      alluvial: 90,
      black: 78,
      sandy: 74,
      clay: 65
    },
    expectedYieldKgPerAcre: 8500,
    mandiPricePerQuintal: 2400,
    priceTrend: "Falling",
    predictedPrice7Days: 2200,
    predictedPrice14Days: 2050,
    sellingConfidence: 88,
    recommendedAction: "SELL NOW",
    bestSellingWindow: "Sell within 24-48 Hours (Peak Mandi Window)",
    sellingReason: "Prices predicted to drop by 8-12% next week due to excess arrivals from neighboring southern districts.",
    growingPeriodDays: 90,
    suitableSeason: "Kharif & Rabi (Aug - Feb)",
    soilCompatibility: "Well-drained loamy or red soil (pH 6.0 - 7.5)",
    waterRequirement: "Medium",
    costsPerAcre: {
      seed: 6000,
      fertilizer: 6500,
      labor: 5500,
      irrigation: 1500,
      transportPerQuintal: 60
    },
    reasons: [
      "Optimal soil pH and high response to balanced NPK fertigation",
      "High regional wholesale mandi demand index (88/100)",
      "Strong net margin with peak harvest turnaround",
      "Low susceptibility to pest surge in current temperature profile"
    ],
    tips: [
      "Use drip irrigation with silver-black mulching sheets to preserve 35% soil moisture.",
      "Install yellow sticky traps and pheromone traps 15 days after transplanting."
    ],
    pestsAndDiseases: "Early Blight, Fruit Borer & Leaf Curl Virus",
    wasteDetails: {
      wasteKgPerAcre: 1200,
      recommendedUse: "Biomass Pellets",
      pricePerKg: 3.75,
      processDescription: "Tomato vines and biomass can be chopped and densified into bio-pellets or converted to rich vermicompost.",
      buyerNetwork: ["Guntur BioPower", "Andhra Organic Grower Federation", "Green Energy BioPellet Works"],
      co2PerKg: 0.45
    },
    mandiOffsets: [
      { name: "Local Mandi Hub", distKm: 12, priceOffset: 0, transport: 60 },
      { name: "Regional Terminal Yard", distKm: 48, priceOffset: 150, transport: 190 },
      { name: "Secondary Sub-Market", distKm: 25, priceOffset: -50, transport: 100 }
    ]
  },
  "Chilli": {
    name: "Chilli",
    localName: "మిర్చి / मिर्च",
    emoji: "🌶️",
    category: "Spice",
    suitabilityScoreBySoil: {
      loamy: 92,
      black: 89,
      red: 85,
      alluvial: 82,
      sandy: 70,
      clay: 60
    },
    expectedYieldKgPerAcre: 2400,
    mandiPricePerQuintal: 18500,
    priceTrend: "Rising",
    predictedPrice7Days: 19200,
    predictedPrice14Days: 19800,
    sellingConfidence: 91,
    recommendedAction: "WAIT",
    bestSellingWindow: "Hold for 7-10 Days for Export Surge (+₹1,300/qtl)",
    sellingReason: "Heavy export demand from East Asia and strong oleoresin processor buying expected to drive rates upward.",
    growingPeriodDays: 150,
    suitableSeason: "Kharif & Late Kharif (July - Jan)",
    soilCompatibility: "Rich sandy loam to black clay loam with excellent drainage",
    waterRequirement: "Medium",
    costsPerAcre: {
      seed: 8000,
      fertilizer: 14000,
      labor: 12000,
      irrigation: 2500,
      transportPerQuintal: 80
    },
    reasons: [
      "Top export grade price surge recorded in Guntur & Khammam benchmark yards",
      "High capsanthin & capsaicin content favored by commercial buyers",
      "Highest revenue-to-acre ratio among cash crops in the region",
      "Excellent storage life when dried properly on raised cement yards"
    ],
    tips: [
      "Install blue sticky traps (25/acre) to control Thrips parvispinus early.",
      "Apply Pseudomonas fluorescens root dip during seedling transplantation."
    ],
    pestsAndDiseases: "Black Thrips, Mites, Powdery Mildew & Anthracnose",
    wasteDetails: {
      wasteKgPerAcre: 900,
      recommendedUse: "Biochar / Soil Conditioner",
      pricePerKg: 4.20,
      processDescription: "Dry chilli stalks are high in lignin, ideal for slow-pyrolysis biochar production to enrich soil carbon.",
      buyerNetwork: ["Guntur Bio-Carbon Works", "Deccan Organic Producers", "Kisan Biochar Hub"],
      co2PerKg: 0.52
    },
    mandiOffsets: [
      { name: "Asia's Largest Chilli Yard", distKm: 14, priceOffset: 0, transport: 80 },
      { name: "Cold Storage Terminal Mandi", distKm: 38, priceOffset: 450, transport: 220 },
      { name: "District APMC Yard", distKm: 22, priceOffset: -200, transport: 110 }
    ]
  },
  "Cotton": {
    name: "Cotton",
    localName: "పత్తి / कपास",
    emoji: "🧶",
    category: "Cash Crop",
    suitabilityScoreBySoil: {
      black: 95,
      alluvial: 88,
      loamy: 84,
      red: 78,
      clay: 75,
      sandy: 50
    },
    expectedYieldKgPerAcre: 1200,
    mandiPricePerQuintal: 7400,
    priceTrend: "Stable",
    predictedPrice7Days: 7450,
    predictedPrice14Days: 7350,
    sellingConfidence: 86,
    recommendedAction: "SELL NOW",
    bestSellingWindow: "Sell within 3-5 Days at Active Ginning Mills",
    sellingReason: "CCI procurement centers are actively buying above MSP; spinning mill parity is currently optimal.",
    growingPeriodDays: 160,
    suitableSeason: "Kharif (June - Dec)",
    soilCompatibility: "Deep black cotton soil (Vertisols) with high moisture retention",
    waterRequirement: "Medium",
    costsPerAcre: {
      seed: 4000,
      fertilizer: 8000,
      labor: 6500,
      irrigation: 1500,
      transportPerQuintal: 70
    },
    reasons: [
      "Guaranteed price safety above Government MSP benchmark (₹7,121/qtl)",
      "High biomass byproduct value (stalks convert into industrial briquettes)",
      "Deep taproot system withstands mild mid-season dry spells",
      "Strong demand from domestic textile mills and local ginners"
    ],
    tips: [
      "Maintain spacing of 90cm x 60cm for maximum aeration and boll size.",
      "Spray 2% DAP with 1% Magnesium Sulphate during boll formation stage."
    ],
    pestsAndDiseases: "Pink Bollworm, Whiteflies & Leaf Spodoptera",
    wasteDetails: {
      wasteKgPerAcre: 1600,
      recommendedUse: "Biomass Pellets",
      pricePerKg: 3.60,
      processDescription: "Cotton stalks are dense in cellulose, widely bought for industrial boilers and power generation briquettes.",
      buyerNetwork: ["Southern Briquetting Industries", "Andhra Bio-Fuel Consortium", "Guntur Agro-Energy"],
      co2PerKg: 0.55
    },
    mandiOffsets: [
      { name: "Central Cotton Mandi", distKm: 16, priceOffset: 0, transport: 70 },
      { name: "Cooperative Ginning Mill", distKm: 28, priceOffset: 120, transport: 120 },
      { name: "Private Spinning Cluster", distKm: 42, priceOffset: 180, transport: 180 }
    ]
  },
  "Paddy / Rice": {
    name: "Paddy (Rice)",
    localName: "వరి / धान",
    emoji: "🌾",
    category: "Cereal",
    suitabilityScoreBySoil: {
      clay: 94,
      alluvial: 92,
      black: 86,
      loamy: 82,
      red: 70,
      sandy: 45
    },
    expectedYieldKgPerAcre: 2800,
    mandiPricePerQuintal: 2320,
    priceTrend: "Stable",
    predictedPrice7Days: 2320,
    predictedPrice14Days: 2340,
    sellingConfidence: 94,
    recommendedAction: "WAIT",
    bestSellingWindow: "Hold for Government PPC Centre Opening (Zero Commission)",
    sellingReason: "Direct purchase centers (PPC/DBT) guarantee official Grade-A MSP with direct bank credit and no middlemen deductions.",
    growingPeriodDays: 130,
    suitableSeason: "Kharif & Rabi (June - Nov / Dec - April)",
    soilCompatibility: "Heavy clayey, alluvial soil with water stagnation capacity",
    waterRequirement: "High",
    costsPerAcre: {
      seed: 2500,
      fertilizer: 5500,
      labor: 6000,
      irrigation: 3000,
      transportPerQuintal: 50
    },
    reasons: [
      "Complete price certainty backed by Central MSP framework",
      "Paddy straw generates immediate livestock feed and paper pulp income",
      "Highly suited for canal and assured borewell irrigation commands",
      "Minimal market price crash risk"
    ],
    tips: [
      "Adopt Alternate Wetting and Drying (AWD) to save 25% water without yield penalty.",
      "Apply 25kg Zinc Sulphate per acre during basal puddle preparation."
    ],
    pestsAndDiseases: "Paddy Blast, Brown Plant Hopper (BPH), Stem Borer & Sheath Blight",
    wasteDetails: {
      wasteKgPerAcre: 2800,
      recommendedUse: "Mushroom Cultivation",
      pricePerKg: 2.20,
      processDescription: "Clean paddy straw is the premier substrate for Oyster & Paddy Straw mushroom cultivation and Bio-CNG plants.",
      buyerNetwork: ["Delta Mushroom Farms", "Paddy Straw Bio-CNG Project", "Rythu Fodder Cooperative"],
      co2PerKg: 0.40
    },
    mandiOffsets: [
      { name: "Govt Direct Procurement Centre (PPC)", distKm: 8, priceOffset: 0, transport: 50 },
      { name: "District Rice Mill Complex", distKm: 24, priceOffset: 40, transport: 90 },
      { name: "Main APMC Grain Yard", distKm: 18, priceOffset: -20, transport: 75 }
    ]
  },
  "Maize / Corn": {
    name: "Maize (Corn)",
    localName: "మొక్కజొన్న / मक्का",
    emoji: "🌽",
    category: "Cereal",
    suitabilityScoreBySoil: {
      loamy: 93,
      red: 88,
      alluvial: 87,
      black: 84,
      sandy: 72,
      clay: 68
    },
    expectedYieldKgPerAcre: 3400,
    mandiPricePerQuintal: 2250,
    priceTrend: "Rising",
    predictedPrice7Days: 2310,
    predictedPrice14Days: 2380,
    sellingConfidence: 89,
    recommendedAction: "WAIT",
    bestSellingWindow: "Hold for 7 Days as Poultry Feed Demand Rises",
    sellingReason: "Feed manufacturers and ethanol distillation units are competing for dry yellow maize stocks.",
    growingPeriodDays: 105,
    suitableSeason: "Kharif, Rabi & Spring",
    soilCompatibility: "Well-drained deep loam to silt loam soils rich in organic matter",
    waterRequirement: "Medium",
    costsPerAcre: {
      seed: 3500,
      fertilizer: 5000,
      labor: 4000,
      irrigation: 2000,
      transportPerQuintal: 55
    },
    reasons: [
      "Fast 105-day harvest turnaround with high yield volume (3.4 tons/acre)",
      "High demand from industrial poultry feed and starch processing plants",
      "Stalks and green cobs command immediate local dairy silage market",
      "Relatively tolerant to brief dry spells compared to paddy"
    ],
    tips: [
      "Scout whorls weekly for Fall Armyworm and apply Bacillus thuringiensis if noticed.",
      "Earthing up at 30-35 days after sowing strengthens root anchoring against wind."
    ],
    pestsAndDiseases: "Fall Armyworm (FAW), Turcicum Leaf Blight & Downy Mildew",
    wasteDetails: {
      wasteKgPerAcre: 2200,
      recommendedUse: "Animal Fodder Enrichment",
      pricePerKg: 2.50,
      processDescription: "Maize stalks and cobs are chopped for enriched silage fodder, providing high nutrition to dairy cattle.",
      buyerNetwork: ["Krishna-Godavari Dairy Union", "Agri-Silage Feed Hub", "Bio-Fodder Processing Unit"],
      co2PerKg: 0.38
    },
    mandiOffsets: [
      { name: "Poultry Feed Mill Direct Gate", distKm: 15, priceOffset: 50, transport: 60 },
      { name: "District APMC Grain Mandi", distKm: 12, priceOffset: 0, transport: 55 },
      { name: "Starch Industry Terminal", distKm: 36, priceOffset: 120, transport: 140 }
    ]
  },
  "Onion": {
    name: "Onion",
    localName: "ఉల్లిపాయ / प्याज",
    emoji: "🧅",
    category: "Vegetable",
    suitabilityScoreBySoil: {
      loamy: 91,
      red: 86,
      alluvial: 85,
      black: 75,
      sandy: 72,
      clay: 55
    },
    expectedYieldKgPerAcre: 6000,
    mandiPricePerQuintal: 2850,
    priceTrend: "Falling",
    predictedPrice7Days: 2600,
    predictedPrice14Days: 2400,
    sellingConfidence: 87,
    recommendedAction: "SELL NOW",
    bestSellingWindow: "Sell Immediately within 48 Hours",
    sellingReason: "High ambient humidity poses storage decay risks; new arrivals from Nashik & Kurnool arriving next week.",
    growingPeriodDays: 110,
    suitableSeason: "Rabi & Late Kharif (Oct - March)",
    soilCompatibility: "Friable, light sandy loam or red loam with pH 6.5 - 7.5",
    waterRequirement: "Medium",
    costsPerAcre: {
      seed: 5000,
      fertilizer: 6000,
      labor: 7000,
      irrigation: 2000,
      transportPerQuintal: 60
    },
    reasons: [
      "High bulk yield per acre with strong wholesale daily consumption demand",
      "Immediate liquidity in wholesale vegetable markets",
      "Short crop duration allows sequential vegetable multi-cropping"
    ],
    tips: [
      "Stop irrigation 10 days before harvesting to allow bulb outer scale curing.",
      "Cure bulbs under shade for 4 days before packing into mesh bags."
    ],
    pestsAndDiseases: "Purple Blotch, Stemphylium Blight & Onion Thrips",
    wasteDetails: {
      wasteKgPerAcre: 800,
      recommendedUse: "Bio-Compost",
      pricePerKg: 3.00,
      processDescription: "Onion outer peels and foliar residue can be co-composted for sulfur-rich organic manure.",
      buyerNetwork: ["Local Organic Farming Club", "Andhra Bio-Fertilizers", "Kisan Manure Works"],
      co2PerKg: 0.35
    },
    mandiOffsets: [
      { name: "Vegetable Wholesale Terminal", distKm: 14, priceOffset: 0, transport: 60 },
      { name: "City Retail Supermarket Yard", distKm: 32, priceOffset: 180, transport: 130 },
      { name: "Local Town Market", distKm: 10, priceOffset: -80, transport: 45 }
    ]
  },
  "Groundnut": {
    name: "Groundnut",
    localName: "వేరుశనగ / मूंगफली",
    emoji: "🥜",
    category: "Oilseed",
    suitabilityScoreBySoil: {
      red: 94,
      sandy: 90,
      loamy: 88,
      alluvial: 78,
      black: 68,
      clay: 45
    },
    expectedYieldKgPerAcre: 1400,
    mandiPricePerQuintal: 6850,
    priceTrend: "Rising",
    predictedPrice7Days: 7100,
    predictedPrice14Days: 7300,
    sellingConfidence: 90,
    recommendedAction: "WAIT",
    bestSellingWindow: "Hold for 10-14 Days as Oil Mill Demand Climbs",
    sellingReason: "Domestic edible oil crushing units are paying premiums for high-oil content dried pods.",
    growingPeriodDays: 115,
    suitableSeason: "Kharif & Rabi (June - Oct / Nov - March)",
    soilCompatibility: "Well-drained loose, friable sandy loam or red sandy loam",
    waterRequirement: "Low",
    costsPerAcre: {
      seed: 7000,
      fertilizer: 3500,
      labor: 4500,
      irrigation: 1500,
      transportPerQuintal: 65
    },
    reasons: [
      "Loose soil enables effortless pegging and high pod setting ratio",
      "Fixes atmospheric nitrogen, leaving 25kg N/acre residue in the soil",
      "Haulms (green/dry plants) are prized as high-protein livestock feed",
      "Low water consumption makes it ideal for semi-arid zones"
    ],
    tips: [
      "Apply 200kg Gypsum per acre at 45 days during peg penetration stage.",
      "Ensure pod moisture is below 8% before bagging to prevent aflatoxin."
    ],
    pestsAndDiseases: "Tikka Leaf Spot, Rust & Leaf Miner",
    wasteDetails: {
      wasteKgPerAcre: 1100,
      recommendedUse: "Animal Fodder Enrichment",
      pricePerKg: 3.80,
      processDescription: "Groundnut haulms and shells provide premier digestible protein for milch cows and sheep.",
      buyerNetwork: ["Rayalaseema Cattle Feed Federation", "Agro-Byproduct Works", "Dairy Farm Association"],
      co2PerKg: 0.48
    },
    mandiOffsets: [
      { name: "Oil Mill Processing Yard", distKm: 18, priceOffset: 80, transport: 75 },
      { name: "Regulated APMC Market", distKm: 12, priceOffset: 0, transport: 65 },
      { name: "District Trading Hub", distKm: 34, priceOffset: 120, transport: 150 }
    ]
  }
};
