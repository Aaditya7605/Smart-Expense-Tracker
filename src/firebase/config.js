import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDPVYSa_vVCDEx3rHMW0Ofmkdxj5BATem4",
  authDomain: "expense-tracker-project-39800.firebaseapp.com",
  projectId: "expense-tracker-project-39800",
  storageBucket: "expense-tracker-project-39800.firebasestorage.app",
  messagingSenderId: "644082166644",
  appId: "1:644082166644:web:bd5ad40ada3f0551b7da21",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
