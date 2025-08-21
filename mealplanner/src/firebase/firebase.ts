// src/firebase/firebase.ts
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Firebase config object (copy from your Firebase Console)
const firebaseConfig = {
  apiKey: "AIzaSyDYG6RkKOJPptP3q49jP9WCsLts1DI5Xas",
  authDomain: "mealplanpro-5f0ac.firebaseapp.com",
  projectId: "mealplanpro-5f0ac",
  storageBucket: "mealplanpro-5f0ac.firebasestorage.app",
  messagingSenderId: "1030893967087",
  appId: "1:1030893967087:web:b7df8d484eebdb1bd82d1a",
  measurementId: "G-2TT9VLYKKJ"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Optional: Analytics (only works in browser)
let analytics;
if (typeof window !== "undefined") {
  analytics = getAnalytics(app);
}

export default app;

