// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  "projectId": "studio-6049499604-e8519",
  "appId": "1:435151414043:web:755aed4a98575514f829be",
  "apiKey": "AIzaSyDTRDdWea-q4TRc-jx-PX0rc0J_xYuNfSc",
  "authDomain": "studio-6049499604-e8519.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "435151414043"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
