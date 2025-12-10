import { initializeApp, FirebaseApp } from "firebase/app";
import { getAnalytics, Analytics } from "firebase/analytics";
import { getDatabase, Database } from "firebase/database";

// Validate environment variables
const envVarMap: Record<string, string | undefined> = {
  'REACT_APP_FIREBASE_API_KEY': process.env.REACT_APP_FIREBASE_API_KEY,
  'REACT_APP_FIREBASE_AUTH_DOMAIN': process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  'REACT_APP_FIREBASE_PROJECT_ID': process.env.REACT_APP_FIREBASE_PROJECT_ID,
  'REACT_APP_FIREBASE_STORAGE_BUCKET': process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  'REACT_APP_FIREBASE_MESSAGING_SENDER_ID': process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  'REACT_APP_FIREBASE_APP_ID': process.env.REACT_APP_FIREBASE_APP_ID,
  'REACT_APP_FIREBASE_DATABASE_URL': process.env.REACT_APP_FIREBASE_DATABASE_URL,
  'REACT_APP_FIREBASE_MEASUREMENT_ID': process.env.REACT_APP_FIREBASE_MEASUREMENT_ID,
};

// Check for missing environment variables
const missingVars = Object.entries(envVarMap)
  .filter(([key, value]) => !value)
  .map(([key]) => key);

if (missingVars.length > 0) {
  console.error('Missing environment variables:', missingVars);
  throw new Error(
    `Missing Firebase environment variables: ${missingVars.join(', ')}\n` +
    `Please create a .env file in the root directory with all required Firebase configuration variables.`
  );
}

// Environment variables validated and loaded

const requiredEnvVars = {
  apiKey: envVarMap.REACT_APP_FIREBASE_API_KEY!,
  authDomain: envVarMap.REACT_APP_FIREBASE_AUTH_DOMAIN!,
  projectId: envVarMap.REACT_APP_FIREBASE_PROJECT_ID!,
  storageBucket: envVarMap.REACT_APP_FIREBASE_STORAGE_BUCKET!,
  messagingSenderId: envVarMap.REACT_APP_FIREBASE_MESSAGING_SENDER_ID!,
  appId: envVarMap.REACT_APP_FIREBASE_APP_ID!,
  databaseURL: envVarMap.REACT_APP_FIREBASE_DATABASE_URL!,
  measurementId: envVarMap.REACT_APP_FIREBASE_MEASUREMENT_ID!,
};

const firebaseConfig = {
  apiKey: requiredEnvVars.apiKey,
  authDomain: requiredEnvVars.authDomain,
  projectId: requiredEnvVars.projectId,
  storageBucket: requiredEnvVars.storageBucket,
  messagingSenderId: requiredEnvVars.messagingSenderId,
  appId: requiredEnvVars.appId,
  databaseURL: requiredEnvVars.databaseURL,
  measurementId: requiredEnvVars.measurementId,
};

let app: FirebaseApp;
try {
  app = initializeApp(firebaseConfig);
} catch (error: any) {
  console.error('Firebase initialization error:', error);
  console.error('Firebase config used:', {
    ...firebaseConfig,
    apiKey: firebaseConfig.apiKey ? `${firebaseConfig.apiKey.substring(0, 10)}...` : 'MISSING',
  });
  throw error;
}

// Analytics may fail in some environments, so wrap in try-catch
let analytics: Analytics | null;
try {
  analytics = getAnalytics(app);
} catch (error) {
  console.warn("Analytics initialization failed:", error);
  analytics = null;
}

let db: Database;
try {
  db = getDatabase(app);
} catch (error: any) {
  console.error('Firebase database initialization error:', error);
  throw error;
}

export { app, analytics, db };
