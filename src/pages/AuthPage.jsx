import { useState } from "react";
import { Navigate } from "react-router-dom";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, sendEmailVerification, signOut } from "firebase/auth";
import { auth, isUniEmail } from "@/firebase";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import PageHeading from "@/components/PageHeading";

export default function AuthPage({ mode }) {
  const { allowed } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [busy, setBusy] = useState(false);
  const isLogin = mode === "login";

  if (allowed) return <Navigate to="/dashboard" replace />;

  function show(text, error = true) {
    setMessage(text);
    setIsError(error);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!isUniEmail(email.trim())) return show("Use your institutional ac.bd email.");
    setBusy(true);
    setMessage("");
    try {
      if (isLogin) {
        const { user } = await signInWithEmailAndPassword(auth, email.trim(), password);
        if (!user.emailVerified) {
          try { await sendEmailVerification(user); } catch { /* sent too recently */ }
          await signOut(auth);
          show("Verify your email first. Check your inbox and spam folder.");
        }
      } else {
        const { user } = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await sendEmailVerification(user);
        await signOut(auth);
        show("Verification email sent. Verify it, then log in.", false);
      }
    } catch (err) {
      const errors = {
        "auth/email-already-in-use": "This email is already registered.",
        "auth/invalid-credential": "Wrong email or password.",
        "auth/weak-password": "Password needs at least 6 characters.",
      };
      show(errors[err.code] || "Something went wrong. Try again.");
    }
    setBusy(false);
  }

  return (
    <div className="max-w-sm mx-auto">
      <PageHeading title={isLogin ? "Login" : "Register"} text="Institutional users only." />
      <form onSubmit={handleSubmit} className="space-y-3">
        <Input type="email" placeholder="name@iiuc.ac.bd" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <div className="relative">
          <Input type={showPassword ? "text" : "password"} placeholder="Password" value={password}
            onChange={(e) => setPassword(e.target.value)} required />
          <button type="button" onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-500">
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        <Button disabled={busy} className="w-full">{busy ? "Please wait..." : isLogin ? "Login" : "Create account"}</Button>
        {message && (
          <Alert variant={isError ? "destructive" : "default"}><AlertDescription>{message}</AlertDescription></Alert>
        )}
      </form>
    </div>
  );
}