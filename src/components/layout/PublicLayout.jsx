import { useAuth } from "@/auth/AuthContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  Mail,
  MapPin,
  Menu,
  Phone,
  Stethoscope,
  X,
} from "lucide-react";
import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";

const NAV_LINKS = [
  { label: "Home", to: "/", end: true },
  { label: "Doctors", to: "/doctors" },
  { label: "Contact", to: "/#contact" },
];

const getDisplayName = (user) =>
  user?.firstName || user?.username || user?.name || "Account";

const PublicLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const { user } = useAuth();

  const displayName = getDisplayName(user);
  const initials = displayName.slice(0, 1).toUpperCase();
  const dashboardPath = user?.role === "admin" ? "/admin" : "/";

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-50 border-b border-border/80 bg-card/85 backdrop-blur supports-[backdrop-filter]:bg-card/75">
        <div className="container-page">
          <div className="flex h-16 items-center justify-between gap-4">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm shadow-primary/25">
                <Stethoscope className="size-5" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-[15px] font-semibold tracking-tight text-foreground">
                  DocBook
                </span>
                <span className="mt-0.5 text-[11px] font-medium text-muted-foreground">
                  Clinic appointments
                </span>
              </span>
            </Link>

            <nav className="hidden items-center gap-1 md:flex">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    cn(
                      "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-secondary text-secondary-foreground"
                        : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="hidden items-center gap-2 md:flex">
              {!user && (
                <>
                  <Button variant="ghost" asChild>
                    <Link to="/login">Log in</Link>
                  </Button>
                  <Button asChild>
                    <Link to="/doctors">
                      Book appointment
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                </>
              )}

              {user && (
                <Link
                  to={dashboardPath}
                  className="flex items-center gap-2 rounded-md border border-border/80 bg-card px-2.5 py-1.5 text-sm font-medium text-foreground shadow-sm transition-colors hover:border-primary/25 hover:bg-secondary/50"
                >
                  <span className="flex size-7 items-center justify-center rounded-full bg-secondary text-[11px] font-semibold text-primary">
                    {initials}
                  </span>
                  <span className="max-w-[120px] truncate">{displayName}</span>
                </Link>
              )}
            </div>

            <button
              className="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation"
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-border bg-card px-4 pb-5 pt-3 md:hidden">
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-secondary text-secondary-foreground"
                        : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <hr className="my-3 border-border" />
            <div className="flex flex-col gap-2">
              {!user ? (
                <>
                  <Button variant="outline" asChild className="w-full justify-center">
                    <Link to="/login" onClick={() => setMobileOpen(false)}>
                      Log in
                    </Link>
                  </Button>
                  <Button asChild className="w-full justify-center">
                    <Link to="/doctors" onClick={() => setMobileOpen(false)}>
                      Book appointment
                    </Link>
                  </Button>
                </>
              ) : (
                <Button asChild className="w-full justify-center">
                  <Link to={dashboardPath} onClick={() => setMobileOpen(false)}>
                    Go to dashboard
                  </Link>
                </Button>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border/80 bg-secondary/40">
        <div className="container-page py-12 lg:py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
            <div className="space-y-4">
              <Link to="/" className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm shadow-primary/20">
                  <Stethoscope className="size-5" />
                </span>
                <span className="text-[15px] font-semibold tracking-tight text-foreground">
                  DocBook
                </span>
              </Link>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                A calmer way to book care. Find the right specialist, choose a
                time that works, and get the appointment you need without phone
                calls or waiting rooms.
              </p>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/80 px-3 py-1 text-xs font-medium text-secondary-foreground">
                <span className="size-1.5 rounded-full bg-primary" />
                Care that fits your day
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-foreground/60">
                Navigate
              </h3>
              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/doctors"
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    Book an appointment
                  </Link>
                </li>
              </ul>
            </div>

            <div id="contact">
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-foreground/60">
                Contact
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                  123 Health Street, Medical City
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="size-4 shrink-0 text-primary" />
                  +1 (555) 123-4567
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="size-4 shrink-0 text-primary" />
                  contact@docbook.com
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-border/80 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <span>
              &copy; {new Date().getFullYear()} DocBook. All rights reserved.
            </span>
            <span>Built for better care.</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
