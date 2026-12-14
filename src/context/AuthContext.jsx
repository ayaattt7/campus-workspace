import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, isUniEmail } from "@/firebase";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
  }, []);

  const allowed = !!user && user.emailVerified && isUniEmail(user.email);

  return (
    <AuthContext.Provider value={{ user, allowed, loading }}>{children}</AuthContext.Provider>
  );
}
