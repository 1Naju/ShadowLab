import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  projectId: "gen-lang-client-0888955029",
  appId: "1:485177170952:web:cec01cfa880b21d73f85bd",
  apiKey: "AIzaSyAYLnBdItQ8hMx-CeYeKuSkYMckDqJl9aQ",
  authDomain: "gen-lang-client-0888955029.firebaseapp.com",
  storageBucket: "gen-lang-client-0888955029.firebasestorage.app",
  messagingSenderId: "485177170952"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
