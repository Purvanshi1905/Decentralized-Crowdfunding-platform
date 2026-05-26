import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyATZkwJ8pjCsWYJwXQq4xt7Kw0wagTJ4wE",
  authDomain: "fundchain-26d2d.firebaseapp.com",
  projectId: "fundchain-26d2d",
  storageBucket: "fundchain-26d2d.firebasestorage.app",
  messagingSenderId: "324344473665",
  appId: "1:324344473665:web:26b026196670a45b4f3ec0",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);