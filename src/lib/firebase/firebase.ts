
import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Public Firebase configuration
export const firebaseConfig = {
  projectId: "privchat-on8fo",
  appId: "1:468508252015:web:d01885636251d2c98cba9a",
  storageBucket: "privchat-on8fo.firebasestorage.app",
  apiKey: "AIzaSyDGjR-YvyLf6rh-hwWMj2GDAAmTkwJRD6s",
  authDomain: "privchat-on8fo.firebaseapp.com",
  messagingSenderId: "468508252015",
};

// Initialize Firebase correctly
let app: FirebaseApp;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
