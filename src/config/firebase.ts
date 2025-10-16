// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth"
import { getFirestore } from "firebase/firestore";
import { getStorage } from 'firebase/storage'
import AsyncStorage from "@react-native-async-storage/async-storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDH4QwYqyW8cg53aCQNk2ld113hJ75oV3I",
  authDomain: "shoppinglist-15b57.firebaseapp.com",
  projectId: "shoppinglist-15b57",
  storageBucket: "shoppinglist-15b57.firebasestorage.app",
  messagingSenderId: "740996654477",
  appId: "1:740996654477:web:f422fc9a17ab9fbc8cc9c4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = initializeAuth(app, {persistence: getReactNativePersistence(AsyncStorage)})
const db = getFirestore(app)
const storage = getStorage(app)

export { auth, db, storage }