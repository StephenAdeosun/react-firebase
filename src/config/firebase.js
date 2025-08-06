// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA5kKIP-Pu7yLKEhs_yUtp1sH1Cv5R3Xac",
  authDomain: "movie-app-authentication.firebaseapp.com",
  projectId: "movie-app-authentication",
  storageBucket: "movie-app-authentication.firebasestorage.app",
  messagingSenderId: "819883510551",
  appId: "1:819883510551:web:ba3c9f7b6efc03b1810552",
  measurementId: "G-9ZVQTBGL2V"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };
