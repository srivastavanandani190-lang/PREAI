// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// 1. Make sure these three imports are at the very top!
 
import { getAuth } from "firebase/auth"; 
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyAN90FhOpEnUwNSdlSFyBEUQkMCSMIx3xk",
  authDomain: "prepai-1691c.firebaseapp.com",
  projectId: "prepai-1691c",
  storageBucket: "prepai-1691c.firebasestorage.app",
  messagingSenderId: "493896726599",
  appId: "1:493896726599:web:ffe1a07c38ade4922ad962",
  measurementId: "G-5799PF8R3N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
// 2. ADD THESE TWO LINES AT THE VERY BOTTOM!
// This is what exports 'auth' so your Login.jsx can use it!
export const auth = getAuth(app);
export const db = getFirestore(app);