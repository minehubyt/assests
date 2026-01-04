
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

// Fallback to a placeholder string to prevent "auth/invalid-api-key" crash during initialization.
// Real authentication and data fetching will still fail if the proper key is not in .env
const apiKey = process.env.REACT_APP_FIREBASE_API_KEY || process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "demo-key-placeholder";

const firebaseConfig = {
  apiKey: apiKey,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || "payrollvedartha.firebaseapp.com",
  databaseURL: process.env.REACT_APP_FIREBASE_DATABASE_URL || "https://payrollvedartha-default-rtdb.firebaseio.com",
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || "payrollvedartha",
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || "payrollvedartha.firebasestorage.app",
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || "1065715934756",
  appId: process.env.REACT_APP_FIREBASE_APP_ID || "1:1065715934756:web:7ea905da02958ed0305ab1",
  measurementId: "G-K379C6NCPZ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
