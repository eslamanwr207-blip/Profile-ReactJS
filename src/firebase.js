// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBxFtX3Cv2AOhbKR3Jc8UwBAMzBw4n7Op0",
  authDomain: "profile-e6eae.firebaseapp.com",
  projectId: "profile-e6eae",
  storageBucket: "profile-e6eae.appspot.com",
  messagingSenderId: "205743059029",
  appId: "1:205743059029:web:0b852646b5712bff7f24dc",
  measurementId: "G-X6TNCF9MJ3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const firebase = getFirestore(app);