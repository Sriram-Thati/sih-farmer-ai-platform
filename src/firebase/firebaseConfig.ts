import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;
const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID || "ais-dev-ma772354rig6bbzvza5sjn";
const authDomain = import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || `${projectId}.firebaseapp.com`;

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let googleProvider: GoogleAuthProvider | null = null;

// Only initialize if a valid API key is present
if (apiKey && typeof apiKey === 'string' && apiKey.length > 5 && !apiKey.includes('your_')) {
  try {
    app = getApps().length === 0 ? initializeApp({ apiKey, projectId, authDomain }) : getApp();
    auth = getAuth(app);
    db = getFirestore(app);
    googleProvider = new GoogleAuthProvider();
  } catch (err) {
    console.warn("Firebase initialization skipped or failed:", err);
  }
}

export { app, auth, db, googleProvider };

