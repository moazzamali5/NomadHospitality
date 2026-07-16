// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-analytics.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBOxP5NsLAtVw4L7hQnf1-_xdiQrFSEEas",
  authDomain: "littlenomadshospitality.firebaseapp.com",
  projectId: "littlenomadshospitality",
  storageBucket: "littlenomadshospitality.firebasestorage.app",
  messagingSenderId: "303801589650",
  appId: "1:303801589650:web:5c43e06a0aac101891ab4b",
  measurementId: "G-NM8CGY29JY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

// Export auth for use in other modules
export { auth };

