import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithCredential
} from 'firebase/auth';
import { auth, db } from './Firebase_conts'; // Import db
import { doc, setDoc } from 'firebase/firestore'; // Import firestore functions
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import { useEffect } from 'react';
import {
  GOOGLE_IOS_CLIENT_ID,
  GOOGLE_ANDROID_CLIENT_ID
} from '@env';

// --- Email/Password Functions ---

export const signIn = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error) {
    console.error("[AuthService] SignIn Error:", error);
    throw error;
  }
};

export const signUp = async (email: string, password: string, firstName: string, lastName: string) => {
  try {
    // 1. Crear usuario en Auth
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // 2. Guardar información adicional en Firestore
    await setDoc(doc(db, "users", user.uid), {
      firstName: firstName,
      lastName: lastName,
      fullName: `${firstName} ${lastName}`, // Guardamos el nombre completo para facilidad de uso
      email: email,
      createdAt: new Date(),
    });

    return user;
  } catch (error) {
    console.error("[AuthService] SignUp Error:", error);
    throw error;
  }
};

export const signOutUser = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("[AuthService] SignOut Error:", error);
    throw error;
  }
};


// --- Google Auth Hook ---

WebBrowser.maybeCompleteAuthSession();

export function useGoogleAuth() {
  const [request, response, promptAsync] = Google.useAuthRequest({
    iosClientId: GOOGLE_IOS_CLIENT_ID,
    androidClientId: GOOGLE_ANDROID_CLIENT_ID,
    scopes: ['profile', 'email'],
  });

  useEffect(() => {
    const handleGoogleSignIn = async () => {
      if (response?.type === 'success') {
        const { id_token } = response.params;
        if (!id_token) return;
        const credential = GoogleAuthProvider.credential(id_token);
        await signInWithCredential(auth, credential);
      }
    };
    handleGoogleSignIn();
  }, [response]);

  return { request, response, promptAsync };
}