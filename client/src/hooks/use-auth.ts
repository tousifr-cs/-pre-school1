import { useState, useEffect } from "react";
import { onAuthStateChanged, signOut, type User as FirebaseUser } from "firebase/auth";
import { auth } from "@/lib/firebase";

export function useAuth() {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      setIsLoading(false);
    });
    return unsubscribe;
  }, []);

  const user = firebaseUser
    ? {
        id: firebaseUser.uid,
        email: firebaseUser.email,
        firstName: firebaseUser.displayName?.split(" ")[0] ?? null,
        lastName: firebaseUser.displayName?.split(" ").slice(1).join(" ") ?? null,
        profileImageUrl: firebaseUser.photoURL,
      }
    : null;

  return {
    user,
    firebaseUser,
    isLoading,
    isAuthenticated: !!firebaseUser,
    logout: () => signOut(auth),
    isLoggingOut: false,
  };
}
