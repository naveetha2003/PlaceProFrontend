
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";



const firebaseConfig = {
  apiKey: "AIzaSyCjqw4UfP6nUAaltzfaT-4Lkd5kHarcySM",
  authDomain: "placepro-fd1c1.firebaseapp.com",
  projectId: "placepro-fd1c1",
  storageBucket: "placepro-fd1c1.firebasestorage.app",
  messagingSenderId: "577402502898",
  appId: "1:577402502898:web:8a47eff4b521a5adf01a6b",
  measurementId: "G-RB7MRVX9KW"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
