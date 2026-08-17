import { initializeApp } from "firebase/app";

import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD1MV0HDjRYxeZ_6BNppNLj4GwXgtcfMBY",
  authDomain: "finance-633f6.firebaseapp.com",
  projectId: "finance-633f6",
  storageBucket: "finance-633f6.firebasestorage.app",
  messagingSenderId: "388970117228",
  appId: "1:388970117228:web:4a38d22776cd7d89000049",
  measurementId: "G-QPHP7TVLNY"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
export { db, auth, provider, doc, setDoc };
