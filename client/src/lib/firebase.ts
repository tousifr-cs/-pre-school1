import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAtCDGRCRNG6ofFfNyVPGT1Bwop7xnAL34",
  authDomain: "pre-school-e1908.firebaseapp.com",
  projectId: "pre-school-e1908",
  storageBucket: "pre-school-e1908.firebasestorage.app",
  messagingSenderId: "703792946491",
  appId: "1:703792946491:web:12123269c192c9adc7eb1e",
  measurementId: "G-2DR6KBQGLC",
};

export const app = initializeApp(firebaseConfig);
export const analytics = isSupported().then((yes) => (yes ? getAnalytics(app) : null));
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
