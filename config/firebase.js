// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAwKmplpDVH4ZFpUKpVnTBtFVQKvRmT1jY",
  authDomain: "blog-generator-c70ea.firebaseapp.com",
  projectId: "blog-generator-c70ea",
  storageBucket: "blog-generator-c70ea.firebasestorage.app",
  messagingSenderId: "568446271316",
  appId: "1:568446271316:web:10356e0c8147b3a8aa52c1",
  measurementId: "G-W6E9MC2ZQC"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const db = getFirestore(app)

export {app,auth,db}