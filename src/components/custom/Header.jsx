import { useEffect, useState } from "react";
import { CircleUserRound, LogOut, Menu, Plane, Plus, X } from "lucide-react";
import { googleLogout } from "@react-oauth/google";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import ThemeToggle from "./ThemeToggle";

const navigationLinkClass = ({ isActive }) =>
  `block rounded-md px-3 py-2 text-sm font-medium transition-colors ${
    isActive
      ? "bg-accent text-accent-foreground"
      : "text-muted-foreground hover:bg-accent/70 hover:text-foreground"
  }`;

const Header = () => {
  const [user, setUser] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      if (storedUser?.email) {
        setUser(storedUser);
        if (location.pathname === "/login") navigate("/", { replace: true });
        return;
      }
    } catch {
      localStorage.removeItem("user");
    }

    setUser(null);
  }, [location.pathname, navigate]);

  const handleLogout = () => {
    googleLogout();
    localStorage.removeItem("user");
    setUser(null);
    setMobileMenuOpen(false);
    navigate("/login", { replace: true });
    toast.success("You have been signed out.");
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex shrink-0 items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Plane className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold tracking-tight sm:text-base">
              CreateTrip <span className="text-muted-foreground">AI</span>
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 sm:flex">
            <NavLink to="/" end className={navigationLinkClass}>
              Discover
            </NavLink>
            {user && (
              <NavLink to="/my-trips" className={navigationLinkClass}>
                My trips
              </NavLink>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="sm:hidden"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </Button>
          <ThemeToggle />
          {user ? (
            <>
              <Button asChild size="sm" className="gap-1.5">
                <Link to="/createtrip">
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Plan a trip</span>
                  <span className="sm:hidden">Plan</span>
                </Link>
              </Button>

              <Popover>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    aria-label="Open account menu"
                    className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border bg-muted text-muted-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    {user.picture ? (
                      <img
                        src={user.picture}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <CircleUserRound className="h-5 w-5" aria-hidden="true" />
                    )}
                  </button>
                </PopoverTrigger>
                <PopoverContent align="end" className="w-60 p-2">
                  <div className="px-2 py-2">
                    <p className="truncate text-sm font-medium">{user.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                  </div>
                  <div className="my-1 border-t" />
                  <Button
                    type="button"
                    variant="ghost"
                    className="w-full justify-start gap-2 text-destructive hover:text-destructive"
                    onClick={handleLogout}
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    Sign out
                  </Button>
                </PopoverContent>
              </Popover>
            </>
          ) : (
            <Button asChild size="sm">
              <Link to="/login">Sign in</Link>
            </Button>
          )}
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t bg-background px-4 py-2 sm:hidden"
        >
          <NavLink to="/" end className={navigationLinkClass} onClick={closeMobileMenu}>
            Discover
          </NavLink>
          {user && (
            <NavLink to="/my-trips" className={navigationLinkClass} onClick={closeMobileMenu}>
              My trips
            </NavLink>
          )}
        </nav>
      )}
    </header>
  );
};

export default Header;
