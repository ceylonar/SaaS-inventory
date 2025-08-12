import { initializeApp, getApps, getApp, type FirebaseOptions } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';

const firebaseConfig: FirebaseOptions = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
let app;
if (!firebaseConfig.apiKey) {
    console.warn('Firebase API Key is not set. The app will not connect to Firebase. See README.md');
} else {
    app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
}

const auth = app ? getAuth(app) : null;
const db = app ? getFirestore(app) : null;

function getFirebaseServices() {
    if (!app || !db || !auth) {
        throw new Error('Firebase is not initialized. Please check your environment variables (see README.md).');
    }
    return { app, db, auth };
}


export { app, db, auth, getFirebaseServices };
