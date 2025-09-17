import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// 🚨 =================================================================
// 🚨 PASTE YOUR FIREBASE CONFIGURATION OBJECT HERE
// 🚨 Go to your Firebase project's settings page.
// 🚨 In the "Your apps" card, select the web app.
// 🚨 In "Firebase SDK snippet", choose "Config" and copy the object.
// 🚨 =================================================================
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "...",
  appId: "..."
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
