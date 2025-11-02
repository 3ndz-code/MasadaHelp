// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDnJWJmRVOrq2qXK314iCl729UOpq9dNbA",
  authDomain: "masada-help.firebaseapp.com",
  projectId: "masada-help",
  storageBucket: "masada-help.firebasestorage.app",
  messagingSenderId: "589513639133",
  appId: "1:589513639133:web:81328437c071cde6c2c734",
  measurementId: "G-YL556H5EFC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
