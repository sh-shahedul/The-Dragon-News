// Import the functions you need from the SDKs you need
import { getAuth } from "firebase/auth";
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAUGB9aEbbQ9wsNdEsCEC7HXgwtW2jXPJ4",
  authDomain: "the-dragon-news-f0dcd.firebaseapp.com",
  projectId: "the-dragon-news-f0dcd",
  storageBucket: "the-dragon-news-f0dcd.firebasestorage.app",
  messagingSenderId: "378405256667",
  appId: "1:378405256667:web:12208fafc1521649a2fbfe"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
 export default app
// Initialize Firebase Authentication and get a reference to the service
export  const auth = getAuth(app)