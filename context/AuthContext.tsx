import { createContext, useContext, useState, ReactNode } from "react";
import { User, createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../lib/firebase";

// 1️⃣ Definer context type
interface AuthContextType {
  user: User | null;
  register: (email: string, password: string) => Promise<void>;
}

// 2️⃣ Lag context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 3️⃣ Provider
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const register = async (email: string, password: string) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    setUser(userCredential.user);
  };

  return (
    <AuthContext.Provider value={{ user, register }}>
      {children}
    </AuthContext.Provider>
  );
};

// 4️⃣ Custom hook
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
