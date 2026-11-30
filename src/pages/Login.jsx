import { useAuth } from '@/auth/AuthContext';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  AlertCircle,
  ArrowLeft,
  CalendarDays,
  Eye,
  EyeOff,
  Loader2,
  Stethoscope,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const highlights = [
  {
    icon: CalendarDays,
    label: "Appointments",
    description: "Review, confirm, and manage requests in one place.",
    tone: "bg-card text-primary",
  },
  {
    icon: Stethoscope,
    label: "Doctors",
    description: "Keep the clinical team and availability up to date.",
    tone: "bg-mint text-mint-foreground",
  },
  {
    icon: Users,
    label: "Patients",
    description: "Access patient records and upcoming visits quickly.",
    tone: "bg-lavender text-lavender-foreground",
  },
];

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    username: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const result = await login(form);
      if (result.success) {
        navigate('/');
      } else {
        setError('Invalid credentials');
      }
    } catch {
      setError('Unable to sign in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-2">
      <aside className="relative hidden flex-col justify-between border-r border-border/70 bg-secondary/70 p-10 lg:flex">
        <Link to="/" className="flex w-fit items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm shadow-primary/25">
            <Stethoscope className="size-4" />
          </span>
          <span className="text-sm font-semibold tracking-tight text-foreground">DocBook</span>
        </Link>

        <div className="max-w-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Clinic workspace
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-foreground">
            Care coordinated, appointments organized.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Sign in to manage appointment requests, the clinical team, and patient
            records from a single workspace.
          </p>

          <ul className="mt-8 space-y-4">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label} className="flex gap-3">
                  <span className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg ${item.tone}`}>
                    <Icon className="size-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.label}</p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} DocBook. All rights reserved.
        </p>
      </aside>

      <main className="flex flex-col bg-card px-6 py-8 sm:px-10">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to site
          </Link>
          <span className="flex items-center gap-2 lg:hidden">
            <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Stethoscope className="size-4" />
            </span>
            <span className="text-sm font-semibold tracking-tight">DocBook</span>
          </span>
        </div>

        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-sm">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Sign in
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Enter your clinic credentials to continue.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="space-y-1.5">
                <label htmlFor="username" className="text-sm font-medium text-foreground">
                  Username
                </label>
                <Input
                  id="username"
                  name="username"
                  type="text"
                  placeholder="your username"
                  autoComplete="username"
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="password" className="text-sm font-medium text-foreground">
                    Password
                  </label>
                  <a
                    href="#"
                    className="text-xs font-medium text-primary underline-offset-4 hover:underline"
                  >
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="pr-10"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute right-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className={cn(
                    "flex items-start gap-2 rounded-md border border-rose-200/70 bg-rose-50 px-3 py-2.5",
                    "text-sm text-rose-700"
                  )}
                >
                  <AlertCircle className="mt-0.5 size-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting && <Loader2 className="size-4 animate-spin" />}
                {submitting ? "Signing in..." : "Sign in"}
              </Button>

              <div className="relative py-1 text-center">
                <span className="absolute inset-x-0 top-1/2 h-px bg-border" />
                <span className="relative bg-card px-2 text-xs uppercase tracking-wide text-muted-foreground">
                  or
                </span>
              </div>

              <Button variant="outline" type="button" className="w-full">
                Login with Google
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Don&apos;t have an account?{" "}
              <a href="#" className="font-medium text-primary underline-offset-4 hover:underline">
                Sign up
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
