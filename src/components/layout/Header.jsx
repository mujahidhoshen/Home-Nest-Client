import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../../context/AuthContext.jsx";
import { initials } from "../../utils/formatters.js";
import Button from "../ui/Button.jsx";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/properties", label: "All Properties" },
  { to: "/add-property", label: "Add Properties" },
  { to: "/my-properties", label: "My Properties" },
  { to: "/my-ratings", label: "My Ratings" }
];

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3 text-[var(--hn-ink)] no-underline" aria-label="HomeNest home">
      <span className="grid h-10 w-10 place-items-center rounded-lg bg-[var(--hn-primary)] text-sm font-black text-white shadow-lg shadow-emerald-900/20">
        HN
      </span>
      <span className="text-xl font-black">HomeNest</span>
    </Link>
  );
}

export default function Header() {
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      setProfileOpen(false);
      setMobileOpen(false);
      toast.success("Logged out successfully");
    } catch (error) {
      toast.error(error.message || "Unable to log out");
    }
  };

  const links = (
    <>
      {navItems.map((item) => (
        <NavLink key={item.to} to={item.to} className="nav-link" onClick={() => setMobileOpen(false)}>
          {item.label}
        </NavLink>
      ))}
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--hn-line)] bg-[rgba(250,248,243,0.9)] backdrop-blur-xl">
      <div className="app-container flex h-20 items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {links}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <div className="relative">
              <button
                type="button"
                className="flex items-center gap-3 rounded-lg border border-[var(--hn-line)] bg-white p-1.5 pr-3 text-left shadow-sm transition hover:border-[rgba(23,107,85,0.35)]"
                onClick={() => setProfileOpen((value) => !value)}
                aria-expanded={profileOpen}
                aria-haspopup="menu"
              >
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || "User profile"} className="h-10 w-10 rounded-lg object-cover" />
                ) : (
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-[var(--hn-soft)] text-sm font-black text-[var(--hn-primary)]">
                    {initials(user.displayName || user.email)}
                  </span>
                )}
                <span className="max-w-32 truncate text-sm font-bold text-[var(--hn-ink)]">{user.displayName || "Account"}</span>
              </button>

              {profileOpen ? (
                <div className="card-hn absolute right-0 mt-3 w-72 p-4" role="menu">
                  <p className="font-extrabold text-[var(--hn-ink)]">{user.displayName || "HomeNest User"}</p>
                  <p className="mt-1 break-all text-sm text-[var(--hn-muted)]">{user.email}</p>
                  <Button type="button" variant="danger" className="mt-4 w-full" onClick={handleLogout}>
                    Log out
                  </Button>
                </div>
              ) : null}
            </div>
          ) : (
            <>
              <Button as={Link} to="/login" variant="secondary">
                Login
              </Button>
              <Button as={Link} to="/register">
                Signup
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className="grid h-11 min-w-16 place-items-center rounded-lg border border-[var(--hn-line)] bg-white px-3 text-sm font-black lg:hidden"
          onClick={() => setMobileOpen((value) => !value)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {mobileOpen ? (
        <div className="border-t border-[var(--hn-line)] bg-[var(--hn-surface)] lg:hidden">
          <div className="app-container grid gap-2 py-4">
            <nav className="grid gap-1" aria-label="Mobile navigation">
              {links}
            </nav>
            <div className="mt-3 grid gap-3 border-t border-[var(--hn-line)] pt-4">
              {user ? (
                <>
                  <div className="flex items-center gap-3 rounded-lg bg-white p-3">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt={user.displayName || "User profile"} className="h-11 w-11 rounded-lg object-cover" />
                    ) : (
                      <span className="grid h-11 w-11 place-items-center rounded-lg bg-[var(--hn-soft)] text-sm font-black text-[var(--hn-primary)]">
                        {initials(user.displayName || user.email)}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="truncate font-extrabold text-[var(--hn-ink)]">{user.displayName || "HomeNest User"}</p>
                      <p className="truncate text-sm text-[var(--hn-muted)]">{user.email}</p>
                    </div>
                  </div>
                  <Button type="button" variant="danger" onClick={handleLogout}>
                    Log out
                  </Button>
                </>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  <Button as={Link} to="/login" variant="secondary" onClick={() => setMobileOpen(false)}>
                    Login
                  </Button>
                  <Button as={Link} to="/register" onClick={() => setMobileOpen(false)}>
                    Signup
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
