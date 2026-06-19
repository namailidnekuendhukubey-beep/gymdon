import React, { createContext, useContext, useState, useEffect } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  updateProfile,
  User
} from "firebase/auth";
import {
  doc,
  getDoc,
  setDoc,
  collection,
  query,
  where,
  onSnapshot,
  orderBy,
  serverTimestamp
} from "firebase/firestore";
import { auth, db, handleFirestoreError, OperationType } from "../firebase";

interface UserProfile {
  uid: string;
  fullName: string;
  email: string;
  phone?: string;
  role: string;
  createdAt?: any;
}

export interface Booking {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  phone: string;
  goal: string;
  preselectedClass: string;
  preselectedTrainer: string;
  preselectedPlan: string;
  ticketNumber: string;
  createdAt: any;
}

interface AuthContextType {
  user: User | null;
  userProfile: UserProfile | null;
  bookings: Booking[];
  loading: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signUpWithEmail: (email: string, pass: string, fullName: string, phone: string) => Promise<void>;
  signInWithEmail: (email: string, pass: string) => Promise<void>;
  logout: () => Promise<void>;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  const clearAuthError = () => setAuthError(null);

  // 1. Google Sign-In Flow
  const signInWithGoogle = async () => {
    setLoading(true);
    setAuthError(null);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const credentialUser = result.user;

      // sync profile in firestore
      const profileRef = doc(db, "users", credentialUser.uid);
      const profileSnap = await getDoc(profileRef);

      if (!profileSnap.exists()) {
        const newProfile: UserProfile = {
          uid: credentialUser.uid,
          fullName: credentialUser.displayName || "Elite Gymdons Athlete",
          email: credentialUser.email || "",
          phone: credentialUser.phoneNumber || "",
          role: "user",
          createdAt: new Date().toISOString()
        };
        await setDoc(profileRef, newProfile);
        setUserProfile(newProfile);
      } else {
        setUserProfile(profileSnap.data() as UserProfile);
      }
    } catch (err: any) {
      console.warn("Google Auth Failure: ", err?.message || err);
      setAuthError(err.message || "Failed to authenticating with Google.");
    } finally {
      setLoading(false);
    }
  };

  // 2. Email & Password Sign Up Flow
  const signUpWithEmail = async (email: string, pass: string, fullName: string, phone: string) => {
    setLoading(true);
    setAuthError(null);
    try {
      const result = await createUserWithEmailAndPassword(auth, email, pass);
      const credentialUser = result.user;

      // Update Auth Profile
      await updateProfile(credentialUser, { displayName: fullName });

      // Save User to Firestore
      const profileRef = doc(db, "users", credentialUser.uid);
      const newProfile: UserProfile = {
        uid: credentialUser.uid,
        fullName,
        email,
        phone,
        role: "user",
        createdAt: new Date().toISOString()
      };
      await setDoc(profileRef, newProfile);
      setUserProfile(newProfile);
    } catch (err: any) {
      console.warn("Email signup failure: ", err?.message || err);
      let errMsg = "Email registration failed.";
      if (err.code === "auth/email-already-in-use") {
        errMsg = "This email is already registered with Gymdons.";
      } else if (err.code === "auth/weak-password") {
        errMsg = "The password is too weak. Choose at least 6 characters.";
      } else if (err.code === "auth/invalid-email") {
        errMsg = "The email address is badly formatted. Please specify a valid email.";
      } else if (err.message && typeof err.message === "string") {
        errMsg = err.message.replace(/^Firebase:\s*/, "").replace(/\s*\(auth\/.*\)\.?$/, "");
      }
      setAuthError(errMsg);
      throw new Error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  // 3. Email & Password Sign In Flow
  const signInWithEmail = async (email: string, pass: string) => {
    setLoading(true);
    setAuthError(null);
    try {
      await signInWithEmailAndPassword(auth, email, pass);
    } catch (err: any) {
      console.warn("Email sign-in failure: ", err?.message || err);
      let errMsg = "Incorrect email address or security password.";
      if (err.code === "auth/wrong-password" || err.code === "auth/user-not-found" || err.code === "auth/invalid-credential") {
        errMsg = "Incorrect email address or security password.";
      } else if (err.code === "auth/invalid-email") {
        errMsg = "The email address is badly formatted. Please specify a valid email.";
      } else if (err.code === "auth/user-disabled") {
        errMsg = "This user profile has been disabled. Contact Gymdons administration.";
      } else if (err.code === "auth/too-many-requests") {
        errMsg = "Too many login attempts. Access is temporarily suspended. Please try again shortly.";
      } else if (err.message && typeof err.message === "string") {
        // Clean out any raw Firebase prefix
        errMsg = err.message.replace(/^Firebase:\s*/, "").replace(/\s*\(auth\/.*\)\.?$/, "");
      }
      setAuthError(errMsg);
      throw new Error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  // 4. Logout Flow
  const logout = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      setUserProfile(null);
      setBookings([]);
    } catch (err: any) {
      console.error("Logout failure: ", err);
    } finally {
      setLoading(false);
    }
  };

  // 5. Auth State Changed Listener
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          // Fetch user profile from Firestore
          const profileRef = doc(db, "users", currentUser.uid);
          const profileSnap = await getDoc(profileRef);
          if (profileSnap.exists()) {
            setUserProfile(profileSnap.data() as UserProfile);
          } else {
            // Backup profile create if logged in first time without signup (e.g. initial Google login anomaly)
            const backupProfile: UserProfile = {
              uid: currentUser.uid,
              fullName: currentUser.displayName || "Elite Gymdons Athlete",
              email: currentUser.email || "",
              phone: currentUser.phoneNumber || "",
              role: "user",
              createdAt: new Date().toISOString()
            };
            await setDoc(profileRef, backupProfile);
            setUserProfile(backupProfile);
          }
        } catch (err) {
          console.error("Failed to recover profile: ", err);
        }
      } else {
        setUserProfile(null);
        setBookings([]);
      }
      setLoading(false);
    });

    return () => unsubscribeAuth();
  }, []);

  // 6. Bookings Realtime Listener
  useEffect(() => {
    if (!user) {
      setBookings([]);
      return;
    }

    const path = "bookings";
    try {
      const bookingsQuery = query(
        collection(db, path),
        where("userId", "==", user.uid)
      );

      const unsubscribeSnapshot = onSnapshot(bookingsQuery, (snapshot) => {
        const fetchedBookings: Booking[] = [];
        snapshot.forEach((docRef) => {
          fetchedBookings.push({
            id: docRef.id,
            ...docRef.data()
          } as Booking);
        });
        
        // Handle sorting on client-side or check server-side
        fetchedBookings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setBookings(fetchedBookings);
      }, (err) => {
        handleFirestoreError(err, OperationType.GET, path);
      });

      return () => unsubscribeSnapshot();
    } catch (err) {
      console.error("Booking sync initiation failure: ", err);
    }
  }, [user]);

  return (
    <AuthContext.Provider
      value={{
        user,
        userProfile,
        bookings,
        loading,
        authError,
        signInWithGoogle,
        signUpWithEmail,
        signInWithEmail,
        logout,
        clearAuthError
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be called inside an AuthProvider");
  }
  return context;
}
