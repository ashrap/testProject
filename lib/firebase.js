// lib/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: "testprosjekt-c7e08.firebasestorage.app",
  messagingSenderId: "824641533535",
  appId: "1:824641533535:web:4c2be50680be469dd20dea",
  measurementId: "G-5X6FM2HES4",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
//const auth = getAuth(app);

export { db };
//export {auth}

