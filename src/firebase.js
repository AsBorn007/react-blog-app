
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyB7kVa8TNmao_dr5wDIMc6YoxVlKiZnjwI",
  authDomain: "authentication-5605e.firebaseapp.com",
  projectId: "authentication-5605e",
  storageBucket: "authentication-5605e.firebasestorage.app",
  messagingSenderId: "507586632313",
  appId: "1:507586632313:web:7407ead0234b3415b4d2a8",
  measurementId: "G-KNCTL65346"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth  = getAuth(app);
const analytics = getAnalytics(app);