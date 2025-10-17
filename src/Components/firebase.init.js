// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC0XbWBnD-7tQ-0oHL6g4EJK3LSB4qmA-I",
  authDomain: "fir-fighter-65f11.firebaseapp.com",
  projectId: "fir-fighter-65f11",
  storageBucket: "fir-fighter-65f11.firebasestorage.app",
  messagingSenderId: "742588085573",
  appId: "1:742588085573:web:ed4921b15cd3457bcf3a2c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);