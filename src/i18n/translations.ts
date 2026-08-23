import { Language } from '../types';

export interface TranslationDict {
  appName: string;
  tagline: string;
  heroHeadline: string;
  heroSubtitle: string;
  getStarted: string;
  tryAdvisor: string;
  dashboard: string;
  aiAdvisor: string;
  crops: string;
  market: string;
  selling: string;
  profit: string;
  risk: string;
  weather: string;
  waste: string;
  explanation: string;
  alerts: string;
  history: string;
  profile: string;
  aiAssistant: string;
  logout: string;
  login: string;
  register: string;
  sellNow: string;
  wait: string;
  estimated: string;
  demoData: string;
  liveData: string;
  whatToGrow: string;
  whereToSell: string;
  whenToSell: string;
  howMuchEarn: string;
  whatRisks: string;
  cropWasteValue: string;
  recommendedCrop: string;
  bestMarket: string;
  sellingDecision: string;
  expectedProfit: string;
  riskScore: string;
  askAdvisor: string;
  submitAdvisor: string;
  generatingAnalysis: string;
  soilType: string;
  landArea: string;
  acres: string;
  waterAvailability: string;
  currentCrop: string;
  expectedQuantity: string;
  kg: string;
  quickActions: string;
  whatIfSimulator: string;
  pricePerQuintal: string;
  netReturn: string;
  distance: string;
  whyThisRecommendation: string;
  chatPlaceholder: string;
}

export const translations: Record<Language, TranslationDict> = {
  en: {
    appName: "Farming Advisor",
    tagline: "AI-Powered Decisions for Smarter Farming",
    heroHeadline: "AI-Powered Decisions for Smarter Farming",
    heroSubtitle: "Know what to grow, where to sell, when to sell and how much you can earn with precision agricultural intelligence.",
    getStarted: "Get Started",
    tryAdvisor: "Try AI Advisor",
    dashboard: "Dashboard",
    aiAdvisor: "AI Advisor",
    crops: "Crop Intelligence",
    market: "Market Intelligence",
    selling: "Selling Decision",
    profit: "Profit Dashboard",
    risk: "Risk Dashboard",
    weather: "Weather Intelligence",
    waste: "Waste-to-Value",
    explanation: "Explainable AI",
    alerts: "Smart Alerts",
    history: "Farmer History",
    profile: "Farmer Profile",
    aiAssistant: "AI Farmer Assistant",
    logout: "Logout",
    login: "Sign In",
    register: "Register",
    sellNow: "SELL NOW",
    wait: "WAIT & MONITOR",
    estimated: "Estimated",
    demoData: "Demo Data",
    liveData: "Live Data",
    whatToGrow: "1. WHAT should I grow?",
    whereToSell: "2. WHERE should I sell?",
    whenToSell: "3. WHEN should I sell?",
    howMuchEarn: "4. HOW MUCH can I earn?",
    whatRisks: "5. WHAT risks should I consider?",
    cropWasteValue: "6. HOW can I get value from crop waste?",
    recommendedCrop: "Recommended Crop",
    bestMarket: "Best Market Mandi",
    sellingDecision: "Selling Timing",
    expectedProfit: "Expected Net Profit",
    riskScore: "Overall Risk Level",
    askAdvisor: "Ask AI Advisor",
    submitAdvisor: "Generate Decision Support Report",
    generatingAnalysis: "Synthesizing AI Agricultural Intelligence...",
    soilType: "Soil Type",
    landArea: "Land Area",
    acres: "Acres",
    waterAvailability: "Water Availability",
    currentCrop: "Target Crop",
    expectedQuantity: "Expected Yield (kg)",
    kg: "kg",
    quickActions: "Quick Actions",
    whatIfSimulator: "Interactive What-If Profit Simulator",
    pricePerQuintal: "₹ per Quintal (100kg)",
    netReturn: "Net Expected Return",
    distance: "Distance",
    whyThisRecommendation: "Why this recommendation?",
    chatPlaceholder: "Ask anything (e.g., 'Should I sell my tomato today?')...",
  },
  te: {
    appName: "SIH రైతు AI",
    tagline: "తెలివైన వ్యవసాయం కోసం AI ఆధారిత నిర్ణయాలు",
    heroHeadline: "తెలివైన వ్యవసాయం కోసం AI ఆధారిత నిర్ణయాలు",
    heroSubtitle: "ఏమి పండించాలి, ఎక్కడ అమ్మాలి, ఎప్పుడు విక్రయించాలి మరియు ఎంత సంపాదించవచ్చో తెలుసుకోండి.",
    getStarted: "ప్రారంభించండి",
    tryAdvisor: "AI సలహాదారుని ప్రయత్నించండి",
    dashboard: "డాష్‌బోర్డ్",
    aiAdvisor: "AI సలహాదారు",
    crops: "పంట సిఫార్సులు",
    market: "మార్కెట్ సమాచారం",
    selling: "విక్రయ నిర్ణయం",
    profit: "లాభాల విశ్లేషణ",
    risk: "రిస్క్ అసెస్‌మెంట్",
    weather: "వాతావరణం",
    waste: "వ్యర్థాల నుండి ఆదాయం",
    explanation: "సిఫార్సు వివరాలు",
    alerts: "హెచ్చరికలు",
    history: "రైతు చరిత్ర",
    profile: "రైతు ప్రొఫైల్",
    aiAssistant: "AI రైతు సహాయకుడు",
    logout: "లాగ్ అవుట్",
    login: "లాగిన్",
    register: "నమోదు",
    sellNow: "ఇప్పుడే అమ్మండి",
    wait: "వేచి ఉండండి",
    estimated: "అంచనా",
    demoData: "డెమో సమాచారం",
    liveData: "ప్రత్యక్ష సమాచారం",
    whatToGrow: "1. నేను ఏమి పండించాలి?",
    whereToSell: "2. ఎక్కడ అమ్మాలి?",
    whenToSell: "3. ఎప్పుడు అమ్మాలి?",
    howMuchEarn: "4. ఎంత సంపాదించగలను?",
    whatRisks: "5. ఏ ప్రమాదాలు ఉన్నాయి?",
    cropWasteValue: "6. వ్యర్థాల నుండి విలువ ఎలా పొందాలి?",
    recommendedCrop: "సిఫార్సు చేసిన పంట",
    bestMarket: "ఉత్తమ మార్కెట్ (మండి)",
    sellingDecision: "విక్రయ సమయం",
    expectedProfit: "ఆశించిన నికర లాభం",
    riskScore: "మొత్తం రిస్క్ స్థాయి",
    askAdvisor: "AI సలహా అడగండి",
    submitAdvisor: "సమగ్ర నివేదికను రూపొందించండి",
    generatingAnalysis: "AI వ్యవసాయ విశ్లేషణ జరుగుతోంది...",
    soilType: "నేల రకం",
    landArea: "భూమి విస్తీర్ణం",
    acres: "ఎకరాలు",
    waterAvailability: "నీటి లభ్యత",
    currentCrop: "లక్ష్య పంట",
    expectedQuantity: "ఆశించిన దిగుబడి (కిలోలు)",
    kg: "కిలోలు",
    quickActions: "త్వరిత చర్యలు",
    whatIfSimulator: "లాభాల అనుకరణ సాధనం",
    pricePerQuintal: "క్వింటాల్‌కు ₹ (100 కిలోలు)",
    netReturn: "నికర ఆదాయం",
    distance: "దూరం",
    whyThisRecommendation: "ఈ సిఫార్సు ఎందుకు?",
    chatPlaceholder: "ఏదైనా అడగండి (ఉదా: 'ఈరోజు టమోటా అమ్మవచ్చా?')...",
  },
  hi: {
    appName: "SIH किसान AI",
    tagline: "स्मार्ट खेती के लिए AI-संचालित निर्णय",
    heroHeadline: "स्मार्ट खेती के लिए AI-संचालित निर्णय",
    heroSubtitle: "जानिए क्या उगाएं, कहां बेचें, कब बेचें और आप कितना कमा सकते हैं।",
    getStarted: "शुरू करें",
    tryAdvisor: "AI सलाहकार आज़माएं",
    dashboard: "डैशबोर्ड",
    aiAdvisor: "AI सलाहकार",
    crops: "फसल चयन",
    market: "मंडी भाव",
    selling: "बिक्री निर्णय",
    profit: "लाभ विश्लेषण",
    risk: "जोखिम विश्लेषण",
    weather: "मौसम की जानकारी",
    waste: "कचरे से कंचन (Waste to Value)",
    explanation: "सिफारिश का कारण",
    alerts: "स्मार्ट अलर्ट",
    history: "किसान इतिहास",
    profile: "किसान प्रोफाइल",
    aiAssistant: "AI किसान सहायक",
    logout: "लॉग आउट",
    login: "लॉग इन",
    register: "पंजीकरण",
    sellNow: "अभी बेचें (SELL NOW)",
    wait: "इंतजार करें (WAIT)",
    estimated: "अनुमानित",
    demoData: "डेमो डेटा",
    liveData: "लाइव डेटा",
    whatToGrow: "1. मुझे क्या उगाना चाहिए?",
    whereToSell: "2. मुझे कहां बेचना चाहिए?",
    whenToSell: "3. मुझे कब बेचना चाहिए?",
    howMuchEarn: "4. मैं कितना कमा सकता हूं?",
    whatRisks: "5. कौन से जोखिम हैं?",
    cropWasteValue: "6. फसल अवशेष से लाभ कैसे लें?",
    recommendedCrop: "अनुशंसित फसल",
    bestMarket: "सर्वश्रेष्ठ मंडी",
    sellingDecision: "बिक्री का सही समय",
    expectedProfit: "अनुमानित शुद्ध लाभ",
    riskScore: "कुल जोखिम स्तर",
    askAdvisor: "AI सलाहकार से पूछें",
    submitAdvisor: "निर्णय सहायता रिपोर्ट बनाएं",
    generatingAnalysis: "AI कृषि विश्लेषण तैयार हो रहा है...",
    soilType: "मिट्टी का प्रकार",
    landArea: "भूमि का क्षेत्रफल",
    acres: "एकड़",
    waterAvailability: "पानी की उपलब्धता",
    currentCrop: "लक्ष्य फसल",
    expectedQuantity: "अनुमानित उपज (किग्रा)",
    kg: "किग्रा",
    quickActions: "त्वरित कार्रवाई",
    whatIfSimulator: "मुनाफा सिमुलेटर",
    pricePerQuintal: "₹ प्रति क्विंटल (100 किग्रा)",
    netReturn: "शुद्ध आय",
    distance: "दूरी",
    whyThisRecommendation: "यह सिफारिश क्यों दी गई?",
    chatPlaceholder: "कुछ भी पूछें (जैसे: 'क्या मुझे आज टमाटर बेचना चाहिए?')...",
  }
};
