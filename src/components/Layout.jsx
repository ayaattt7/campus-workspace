import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "@/firebase";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";

export default function Layout() {
  const { user, allowed } = useAuth();
  const navigate = useNavigate();
  const links = allowed
    ? [["/", "Home"], ["/dashboard", "Dashboard"], ["/notes", "My Notes"]]
    : [["/", "Home"], ["/login", "Login"], ["/register", "Register"]];

  async function handleSignOut() {
    await signOut(auth);
    navigate("/login");
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center gap-3">
          <Link to="/" className="mr-auto flex items-center gap-2 font-bold text-teal-900">
            <span className="grid place-items-center size-9 rounded-lg bg-teal-800 text-white">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 9l10-5 10 5-10 5z" />
                <path d="M6 11.5V16c3.5 3 8.5 3 12 0v-4.5" />
                <path d="M22 9v6" />
              </svg>
            </span>
            Campus Workspace
          </Link>
          <nav className="flex gap-1">
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end
                className={({ isActive }) =>
                  "px-3 py-2 rounded-md text-sm font-medium " +
                  (isActive ? "bg-teal-800 text-white" : "text-slate-600 hover:bg-slate-100")}>
                {label}
              </NavLink>
            ))}
          </nav>
          {allowed && (
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-500 break-all">{user.email}</span>
              <Button variant="outline" onClick={handleSignOut}>Sign out</Button>
            </div>
          )}
        </div>
      </header>
      <main className="w-full max-w-5xl mx-auto px-4 py-6 flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 py-4 text-center text-sm text-slate-500">
        CSE-2340 Software Development I, IIUC
      </footer>
    </div>
  );
}