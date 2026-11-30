import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import BookingForm from "@/components/forms/BookingForm";
import {
  CalendarDays,
  Check,
  ShieldCheck,
  Star,
  Stethoscope,
  UserRound,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const stats = [
  { icon: Stethoscope, label: "Specialists", value: "500+", tone: "bg-secondary text-primary" },
  { icon: UserRound, label: "Patients served", value: "10k+", tone: "bg-mint text-mint-foreground" },
  { icon: ShieldCheck, label: "Partner clinics", value: "50+", tone: "bg-lavender text-lavender-foreground" },
  { icon: Star, label: "Average rating", value: "4.8", tone: "bg-peach text-peach-foreground" },
];

const stepTones = [
  "bg-secondary text-primary",
  "bg-mint text-mint-foreground",
  "bg-lavender text-lavender-foreground",
];

const steps = [
  "Choose your specialist",
  "Pick a date and time",
  "Confirm your appointment",
];

const Hero = ({ onAppointmentAdded }) => {
  const [open, setOpen] = useState(false);

  return (
    <section className="border-b border-border/80 bg-secondary/40">
      <div className="container-page py-14 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card px-3 py-1 text-xs font-medium text-secondary-foreground shadow-sm">
              <span className="size-1.5 rounded-full bg-primary" />
              Appointments available this week
            </div>

            <h1 className="mt-5 max-w-xl text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
              Care that fits around <span className="text-primary">your life.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              Book trusted doctors in minutes. No phone calls, no waiting
              rooms — just clear availability and a confirmed time.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button size="lg" className="h-11 px-6">
                    <CalendarDays className="size-5" />
                    Book appointment
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
                  <DialogHeader>
                    <DialogTitle className="text-xl">Book an appointment</DialogTitle>
                    <DialogDescription>
                      Share a few details and we&apos;ll confirm your booking.
                    </DialogDescription>
                  </DialogHeader>
                  <BookingForm
                    onDialogClose={() => setOpen(false)}
                    onAppointmentAdded={onAppointmentAdded}
                  />
                </DialogContent>
              </Dialog>

              <Button size="lg" variant="outline" asChild className="h-11 px-6">
                <Link to="/doctors">Browse doctors</Link>
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border/80 bg-border sm:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="bg-card px-4 py-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <span className={`flex size-6 items-center justify-center rounded-md ${stat.tone}`}>
                        <Icon className="size-3.5" />
                      </span>
                      <span className="text-[11px] font-medium">{stat.label}</span>
                    </div>
                    <div className="mt-2 text-xl font-semibold tracking-tight text-foreground">
                      {stat.value}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="ml-auto max-w-md overflow-hidden rounded-lg border border-border/80 bg-card shadow-sm">
              <div className="flex items-start justify-between gap-4 p-6 pb-0">
                <div>
                  <p className="section-heading">Quick booking</p>
                  <h2 className="mt-1 text-lg font-semibold text-foreground">
                    Three steps to your visit
                  </h2>
                </div>
                <span className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm shadow-primary/25">
                  <CalendarDays className="size-5" />
                </span>
              </div>

              <ol className="mt-6 space-y-3 px-6">
                {steps.map((step, index) => (
                  <li key={step} className="flex items-center gap-3">
                    <span className={`flex size-7 items-center justify-center rounded-full text-[11px] font-semibold ${stepTones[index]}`}>
                      {index + 1}
                    </span>
                    <span className="text-sm text-foreground">{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t bg-secondary/30 px-6 py-4">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Check className="size-3.5 text-emerald-600" />
                  No account needed
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <ShieldCheck className="size-3.5 text-primary" />
                  Secure booking
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
