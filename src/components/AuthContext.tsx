import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from './Firebase_conts';
import { signIn, signUp as signUpService, signOutUser } from './authService';

// Define la nueva forma del perfil de usuario
interface UserProfile {
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  userProfile: UserProfile | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  // Actualiza la firma de la función signUp
  signUp: (email: string, password: string, firstName: string, lastName: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (authUser) => {
      setIsLoading(true);
      if (authUser) {
        setUser(authUser);
        // El usuario está autenticado, ahora obtenemos su perfil de Firestore
        const userDocRef = doc(db, 'users', authUser.uid);
        const userDocSnap = await getDoc(userDocRef);
        if (userDocSnap.exists()) {
          setUserProfile(userDocSnap.data() as UserProfile);
        } else {
          console.log("No se encontró el perfil del usuario.");
          setUserProfile(null);
        }
      } else {
        // El usuario ha cerrado sesión
        setUser(null);
        setUserProfile(null);
      }
      setIsLoading(false);
    });
    return unsub;
  }, []);

  const login = async (email: string, password: string) => {
    await signIn(email, password);
    // onAuthStateChanged se encargará del resto
  };

  const signUp = async (email: string, password: string, firstName: string, lastName: string) => {
    await signUpService(email, password, firstName, lastName);
    // onAuthStateChanged se encargará del resto
  };

  const logout = async () => {
    await signOutUser();
    // onAuthStateChanged se encargará del resto
  };

  return (
    <AuthContext.Provider value={{ user, userProfile, isLoading, login, signUp, logout }}>
      {children}
    </AuthContext.Provider>
  );
};