import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "1:344642245368:web:f263269a835a1ae768e10d",
  authDomain: "your-project.firebaseapp.com",
  projectId: "kamath-scullinary-hub", // Ensure this line is exactly here
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};

// This "getApps" check prevents the app from initializing twice 
// during Next.js hot-reloading
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, db, storage };