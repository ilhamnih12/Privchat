
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Public Firebase configuration, hardcoded to ensure it's loaded.
export const firebaseConfig = {
  projectId: "privchat-on8fo",
  appId: "1:468508252015:web:d01885636251d2c98cba9a",
  storageBucket: "privchat-on8fo.firebasestorage.app",
  apiKey: "AIzaSyDGjR-YvyLf6rh-hwWMj2GDAAmTkwJRD6s",
  authDomain: "privchat-on8fo.firebaseapp.com",
  messagingSenderId: "468508252015",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
