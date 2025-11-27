// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBpounUxPhIdPXuyBV303oHPdZbMIBzxPg",
  authDomain: "assignment-10-29e62.firebaseapp.com",
  projectId: "assignment-10-29e62",
  storageBucket: "assignment-10-29e62.firebasestorage.app",
  messagingSenderId: "860981793357",
  appId: "1:860981793357:web:0295232fd7805e3d200204"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);