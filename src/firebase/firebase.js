// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { GoogleAuthProvider } from "firebase/auth";


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCjHvRkpa_EApWJsTMF-OUmx6UE-TePxLk",
  authDomain: "eco-bazar-930c6.firebaseapp.com",
  projectId: "eco-bazar-930c6",
  storageBucket: "eco-bazar-930c6.firebasestorage.app",
  messagingSenderId: "866154482216",
  appId: "1:866154482216:web:579ddd345ae6aa0c0e031d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();

export {auth, googleProvider};
export default app;