import { Button } from "@/components/ui/button";
import { ArrowLeft, Home, Stethoscope } from "lucide-react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b border-border/80 bg-card">
        <div className="container-page flex h-16 items-center">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm shadow-primary/25">
              <Stethoscope className="size-4" />
            </span>
            <span className="text-sm font-semibold tracking-tight text-foreground">
              DocBook
            </span>
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center bg-secondary/30 px-6 py-16">
        <div className="w-full max-w-md text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-card text-primary shadow-sm">
            <Stethoscope className="size-7" />
          </div>
          <p className="mt-5 text-6xl font-semibold tracking-tight text-primary/25">404</p>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
            Page not found
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            The page you are looking for may have moved or no longer exists. Head
            back to the homepage or browse available doctors.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild>
              <Link to="/">
                <Home className="size-4" />
                Back to homepage
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/doctors">
                Browse doctors
                <ArrowLeft className="size-4 rotate-180" />
              </Link>
            </Button>
          </div>

          <p className="mt-8 text-xs text-muted-foreground">
            Looking for the clinic workspace?{" "}
            <Link to="/login" className="font-medium text-primary underline-offset-4 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
