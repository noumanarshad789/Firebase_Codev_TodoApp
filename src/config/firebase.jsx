// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";  // For Authentication...
import { getFirestore } from "firebase/firestore"; // This line is copied from cloud Firestore.


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB-N5s9EDN6_JZIMuLx5kdbzRuEv98WVV0",
  authDomain: "todoapp-wmad.firebaseapp.com",
  projectId: "todoapp-wmad",
  storageBucket: "todoapp-wmad.firebasestorage.app",
  messagingSenderId: "437228484693",
  appId: "1:437228484693:web:27744fb55351af5d57bcdc",
  measurementId: "G-1WR07ECL0V"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Cloud Firestore and get a reference to the service
const firestore = getFirestore(app); // This comes with above.

// This is from Authentication..
const auth = getAuth(app);

const storage = getStorage(app);

export {analytics,auth, firestore,storage }