// config/firebaseConfig.ts

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDR0meYSPlqCFStVC6AfcErzC5y-UK7mTw",
  authDomain: "dermacareapp-96dd6.firebaseapp.com",
  projectId: "dermacareapp-96dd6",
  storageBucket: "dermacareapp-96dd6.appspot.com", // ⚠️ corrected
  messagingSenderId: "380484441235",
  appId: "1:380484441235:web:155ce895a0a88b86eaa966",
  measurementId: "G-XYRQQQJFTM",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Firebase services exports
export const auth = getAuth(app);        // Authentication
export const db = getFirestore(app);     // Firestore Database
export const storage = getStorage(app);  // Firebase Storage