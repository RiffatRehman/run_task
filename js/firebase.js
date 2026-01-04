// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";  

const firebaseConfig = {
  apiKey: "AIzaSyCE0Ub46e8kIaWc_m6cPPInL9Gs8mMnlDw",
  authDomain: "run-task-814bb.firebaseapp.com",
  projectId: "run-task-814bb",
  storageBucket: "run-task-814bb.firebasestorage.app",
  messagingSenderId: "334571166032",
  appId: "1:334571166032:web:d27ec23a7fef2d5e877455"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app); //  
