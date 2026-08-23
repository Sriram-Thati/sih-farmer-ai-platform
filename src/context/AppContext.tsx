import React, { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged, signOut as fbSignOut } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/firebaseConfig';
import { Language, FarmerProfile, AdvisorCombinedResponse, SmartAlert } from '../types';
import { translations, TranslationDict } from '../i18n/translations';
import { fetchAdvisorDecision } from '../services/apiService';
import { DEMO_ALERTS } from '../data/demoData';

export interface AppUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL?: string | null;
}

interface AppContextType {
  user: AppUser | null;
  loadingAuth: boolean;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationDict;
  profile: FarmerProfile;
  setProfile: React.Dispatch<React.SetStateAction<FarmerProfile>>;
  saveProfile: (p: FarmerProfile) => Promise<void>;
  advisorData: AdvisorCombinedResponse | null;
  setAdvisorData: React.Dispatch<React.SetStateAction<AdvisorCombinedResponse | null>>;
  loadingAdvisor: boolean;
  runAdvisor: (overrideInput?: Partial<FarmerProfile & { expected_quantity: number }>) => Promise<void>;
  changeCrop: (cropName: string) => Promise<void>;
  refreshWeather: (location?: string) => Promise<void>;
  alerts: SmartAlert[];
  unreadAlertsCount: number;
  markAlertRead: (id: string) => void;
  signInDirect: (email: string, name?: string) => void;
  signOut: () => Promise<void>;
}

const defaultProfile: FarmerProfile = {
  userId: 'guest-farmer',
  name: 'Ramesh Prasad',
  phone: '+91 98765 43210',
  location: 'Guntur',
  district: 'Guntur',
  state: 'Andhra Pradesh',
  landArea: 2.0,
  soilType: 'loamy',
  waterAvailability: 'medium',
  preferredLanguage: 'en',
  currentCrop: 'Tomato'
};

const defaultDemoUser: AppUser = {
  uid: 'demo-farmer-guntur',
  displayName: 'Ramesh Prasad',
  email: 'ramesh.prasad@farmer.in'
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AppUser | null>(() => {
    try {
      const savedUser = localStorage.getItem('sih_farmer_user');
      return savedUser ? JSON.parse(savedUser) : defaultDemoUser;
    } catch {
      return defaultDemoUser;
    }
  });

  const [loadingAuth, setLoadingAuth] = useState(false);
  const [language, setLanguageState] = useState<Language>('en');

  const [profile, setProfile] = useState<FarmerProfile>(() => {
    try {
      const saved = localStorage.getItem('sih_farmer_profile');
      return saved ? JSON.parse(saved) : defaultProfile;
    } catch {
      return defaultProfile;
    }
  });

  const [advisorData, setAdvisorData] = useState<AdvisorCombinedResponse | null>(null);
  const [loadingAdvisor, setLoadingAdvisor] = useState(false);
  const [alerts, setAlerts] = useState<SmartAlert[]>(DEMO_ALERTS);

  const t = translations[language] || translations.en;

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('sih_farmer_lang', lang);
  };

  useEffect(() => {
    const savedLang = localStorage.getItem('sih_farmer_lang') as Language;
    if (savedLang && ['en', 'te', 'hi'].includes(savedLang)) {
      setLanguageState(savedLang);
    }
  }, []);

  useEffect(() => {
    if (!auth) {
      return;
    }

    try {
      const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
        if (currentUser) {
          const appUser: AppUser = {
            uid: currentUser.uid,
            email: currentUser.email,
            displayName: currentUser.displayName || currentUser.email?.split('@')[0] || 'Farmer'
          };
          setUser(appUser);
          localStorage.setItem('sih_farmer_user', JSON.stringify(appUser));

          if (db) {
            try {
              const userDocRef = doc(db, 'farmers', currentUser.uid);
              const docSnap = await getDoc(userDocRef);
              if (docSnap.exists()) {
                const data = docSnap.data() as FarmerProfile;
                setProfile(data);
                localStorage.setItem('sih_farmer_profile', JSON.stringify(data));
                if (data.preferredLanguage) {
                  setLanguage(data.preferredLanguage);
                }
              } else {
                const initial: FarmerProfile = {
                  ...profile,
                  userId: currentUser.uid,
                  name: appUser.displayName || 'Farmer'
                };
                setProfile(initial);
                localStorage.setItem('sih_farmer_profile', JSON.stringify(initial));
                await setDoc(userDocRef, initial);
              }
            } catch (e) {
              console.warn("Firestore profile load warning:", e);
            }
          }
        }
      });

      return () => unsubscribe();
    } catch (err) {
      console.warn("Auth listener skipped:", err);
    }
  }, []);

  useEffect(() => {
    runAdvisor();
  }, [language]);

  const saveProfile = async (p: FarmerProfile) => {
    setProfile(p);
    localStorage.setItem('sih_farmer_profile', JSON.stringify(p));

    if (user && db) {
      try {
        const userDocRef = doc(db, 'farmers', user.uid);
        await setDoc(userDocRef, p, { merge: true });
      } catch (err) {
        console.warn("Could not sync profile to cloud:", err);
      }
    }
  };

  const signInDirect = (email: string, name?: string) => {
    const newUser: AppUser = {
      uid: 'farmer-' + Math.random().toString(36).substring(2, 9),
      email: email,
      displayName: name || email.split('@')[0] || 'Farmer'
    };
    setUser(newUser);
    localStorage.setItem('sih_farmer_user', JSON.stringify(newUser));

    const updatedProfile: FarmerProfile = {
      ...profile,
      userId: newUser.uid,
      name: newUser.displayName || profile.name
    };
    saveProfile(updatedProfile);
  };

  const runAdvisor = async (overrideInput?: Partial<FarmerProfile & { expected_quantity: number }>) => {
    setLoadingAdvisor(true);
    try {
      const activeProf = { ...profile, ...overrideInput };
      const response = await fetchAdvisorDecision({
        farmer_id: user ? user.uid : 'F001',
        location: activeProf.location || 'Guntur',
        land_area: Number(activeProf.landArea) || 2,
        soil_type: activeProf.soilType || 'loamy',
        water_availability: activeProf.waterAvailability || 'medium',
        crop: activeProf.currentCrop || 'Tomato',
        expected_quantity: overrideInput?.expected_quantity || Math.round((activeProf.landArea || 2) * 4000),
        language: language
      });
      setAdvisorData(response);
      if (response.alerts && response.alerts.length > 0) {
        setAlerts(response.alerts);
      }
    } catch (err) {
      console.error("Advisor execution error:", err);
    } finally {
      setLoadingAdvisor(false);
    }
  };

  const changeCrop = async (cropName: string) => {
    const updatedProf: FarmerProfile = {
      ...profile,
      currentCrop: cropName
    };
    setProfile(updatedProf);
    localStorage.setItem('sih_farmer_profile', JSON.stringify(updatedProf));

    if (user && db) {
      try {
        const userDocRef = doc(db, 'farmers', user.uid);
        await setDoc(userDocRef, { currentCrop: cropName }, { merge: true });
      } catch (err) {
        console.warn("Could not sync crop change to firestore:", err);
      }
    }

    await runAdvisor({ currentCrop: cropName });
  };

  const refreshWeather = async (locationOverride?: string) => {
    try {
      const loc = locationOverride || profile.location || 'Guntur';
      const res = await fetch(`/api/weather/live?location=${encodeURIComponent(loc)}`);
      if (res.ok) {
        const liveW = await res.json();
        setAdvisorData(prev => prev ? { ...prev, weather: liveW } : null);
      }
    } catch (err) {
      console.warn("Could not refresh live weather:", err);
    }
  };

  const markAlertRead = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, isRead: true } : a));
  };

  const signOut = async () => {
    if (auth) {
      try {
        await fbSignOut(auth);
      } catch (e) {
        console.warn("Sign out fallback:", e);
      }
    }
    localStorage.removeItem('sih_farmer_user');
    setUser(null);
  };

  const unreadAlertsCount = alerts.filter(a => !a.isRead).length;

  return (
    <AppContext.Provider
      value={{
        user,
        loadingAuth,
        language,
        setLanguage,
        t,
        profile,
        setProfile,
        saveProfile,
        advisorData,
        setAdvisorData,
        loadingAdvisor,
        runAdvisor,
        changeCrop,
        refreshWeather,
        alerts,
        unreadAlertsCount,
        markAlertRead,
        signInDirect,
        signOut
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

