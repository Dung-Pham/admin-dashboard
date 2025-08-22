// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDi6IqgR-aJpkvsNNvHT5qGnCcrJBu9EHk",
  authDomain: "ecommerce-webapp-5d196.firebaseapp.com",
  projectId: "ecommerce-webapp-5d196",
  storageBucket: "ecommerce-webapp-5d196.firebasestorage.app",
  messagingSenderId: "925228282628",
  appId: "1:925228282628:web:9150261d4ff813f83d5651"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services (DB) & Auth
export const db = getFirestore(app);
export const auth = getAuth(app);
