
'use server'

import { cookies } from 'next/headers'
import { getFirebaseServices } from './firebase';
import { getSession, encrypt, decrypt } from '@/lib/session';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut as firebaseSignOut, type User as FirebaseUser } from 'firebase/auth';
import { setDoc, doc, getDoc, serverTimestamp, collection } from 'firebase/firestore';
import type { UserProfile } from './types';
import { z } from 'zod';

export interface User extends UserProfile {}

export async function login(formData: FormData) {
    const { auth, db } = getFirebaseServices();
    
    const LoginSchema = z.object({
        email: z.string().email(),
        password: z.string().min(6),
    });

    const parsed = LoginSchema.safeParse(Object.fromEntries(formData.entries()));
    if (!parsed.success) {
        throw new Error("Invalid credentials");
    }

    const { email, password } = parsed.data;

    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    const userProfile = await fetchAndCreateUserProfile(user);
    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
    const session = await encrypt({ user: userProfile, expires });

    cookies().set('session', session, { expires, httpOnly: true });

    return userProfile;
}

export async function signup(formData: FormData) {
     const { auth, db } = getFirebaseServices();

     const SignupSchema = z.object({
        businessName: z.string().min(2),
        email: z.string().email(),
        password: z.string().min(6),
    });

    const parsed = SignupSchema.safeParse(Object.fromEntries(formData.entries()));
    if (!parsed.success) {
        throw new Error("Invalid signup data.");
    }

    const { email, password, businessName } = parsed.data;

    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    const userProfile = await fetchAndCreateUserProfile(user, { businessName });

    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
    const session = await encrypt({ user: userProfile, expires });

    cookies().set('session', session, { expires, httpOnly: true });
    
    return userProfile;
}

async function fetchAndCreateUserProfile(user: FirebaseUser, additionalData: Record<string, any> = {}): Promise<UserProfile> {
    const { db } = getFirebaseServices();
    const userDocRef = doc(db, 'users', user.uid);
    let userDoc = await getDoc(userDocRef);

    if (!userDoc.exists()) {
        const newUserProfile: Omit<UserProfile, 'id' | 'created_at' | 'updated_at'> = {
            email: user.email!,
            name: user.displayName || user.email!.split('@')[0],
            businessName: additionalData.businessName || 'My Store',
            role: 'admin',
        };
        
        await setDoc(userDocRef, {
            ...newUserProfile,
            created_at: serverTimestamp(),
            updated_at: serverTimestamp(),
        });
        userDoc = await getDoc(userDocRef);
    }
    
    const profileData = userDoc.data();
    return {
        id: user.uid,
        ...profileData,
        created_at: profileData?.created_at?.toDate().toISOString(),
        updated_at: profileData?.updated_at?.toDate().toISOString(),
    } as UserProfile;
}


export async function logout() {
    const { auth } = getFirebaseServices();
    await firebaseSignOut(auth);
    cookies().set('session', '', { expires: new Date(0) });
}

export async function getUser(): Promise<User | null> {
    const session = await getSession();
    return session?.user ?? null;
}
