import { useAuth } from '@/auth/AuthContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { getAppointments, getDoctors, getPatients } from '@/services/firebaseService';
import {
  ArrowRight,
  CalendarDays,
  Clock,
  Inbox,
  Stethoscope,
  Users,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const statusVariant = (value) => {
  const status = String(value || "").toLowerCase();
  if (["accepted", "confirmed", "completed", "active"].includes(status)) return "success";
  if (["pending", "requested", "waiting", "scheduled"].includes(status)) return "warning";
  if (["canceled", "cancelled", "rejected", "declined"].includes(status)) return "danger";
  return "secondary";
};

const formatDate = (value) => {
  if (!value) return "—";
  if (typeof value?.toDate === "function") return value.toDate().toLocaleDateString();
  if (typeof value === "object" && value.seconds) {
    return new Date(value.seconds * 1000).toLocaleDateString();
  }
  return value;
};

const quickLinks = [
  {
    to: "/admin/appointments",
    label: "Manage appointments",
    description: "Review and confirm requests",
    icon: CalendarDays,
    tone: "bg-secondary text-primary",
  },
  {
    to: "/admin/doctors",
    label: "Doctors",
    description: "Browse the clinical team",
    icon: Stethoscope,
    tone: "bg-mint text-mint-foreground",
  },
  {
    to: "/admin/patients",
    label: "Patients",
    description: "View patient records",
    icon: Users,
    tone: "bg-lavender text-lavender-foreground",
  },
];

const avatarTones = [
  "bg-secondary text-primary",
  "bg-mint text-mint-foreground",
  "bg-lavender text-lavender-foreground",
  "bg-peach text-peach-foreground",
];

const AdminDashboard = () => {
  const { user } = useAuth();
  const [data, setData] = useState({
    doctors: [],
    patients: [],
    appointments: [],
    loading: true,
  });

  useEffect(() => {
    let mounted = true;

    const loadData = async () => {
      const results = await Promise.allSettled([
        getDoctors(),
        getPatients(),
        getAppointments(),
      ]);

      if (!mounted) return;

      const pick = (result) =>
        result.status === "fulfilled" && Array.isArray(result.value)
          ? result.value
          : [];

      setData({
        doctors: pick(results[0]),
        patients: pick(results[1]),
        appointments: pick(results[2]),
        loading: false,
      });
    };

    loadData();

    return () => {
      mounted = false;
    };
  }, []);

  const { doctors, patients, appointments, loading } = data;

  const pendingCount = appointments.filter(
    (appointment) => appointment.status?.toLowerCase() === "pending"
  ).length;

  const recentAppointments = appointments.slice(0, 5);

  const displayName =
    user?.firstName || user?.username || user?.name || "";

  const stats = [
    {
      label: "Appointments",
      value: appointments.length,
      icon: CalendarDays,
      to: "/admin/appointments",
      tone: "bg-secondary text-primary",
    },
    {
      label: "Doctors",
      value: doctors.length,
      icon: Stethoscope,
      to: "/admin/doctors",
      tone: "bg-mint text-mint-foreground",
    },
    {
      label: "Patients",
      value: patients.length,
      icon: Users,
      to: "/admin/patients",
      tone: "bg-lavender text-lavender-foreground",
    },
    {
      label: "Pending",
      value: pendingCount,
      icon: Clock,
      to: "/admin/appointments",
      tone: "bg-peach text-peach-foreground",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow">Overview</p>
        <h1 className="page-title mt-1">
          Welcome back{displayName ? `, ${displayName}` : ""}
        </h1>
        <p className="page-subtitle">
          Here is what is happening across the clinic right now.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.65fr_1fr]">
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Link
                  key={stat.label}
                  to={stat.to}
                  className="group rounded-lg border border-border/80 bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex size-9 items-center justify-center rounded-md ${stat.tone}`}
                    >
                      <Icon className="size-4" />
                    </span>
                    <ArrowRight className="size-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                  {loading ? (
                    <Skeleton className="mt-4 h-7 w-10" />
                  ) : (
                    <p className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
                      {stat.value}
                    </p>
                  )}
                  <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {stat.label}
                  </p>
                </Link>
              );
            })}
          </div>

          <div className="overflow-hidden rounded-lg border border-border/80 bg-card shadow-sm">
            <div className="flex items-center justify-between border-b px-5 py-4">
              <div>
                <h2 className="text-sm font-semibold text-foreground">
                  Recent appointments
                </h2>
                <p className="text-xs text-muted-foreground">
                  Latest requests booked into the clinic.
                </p>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/admin/appointments">
                  View all
                  <ArrowRight className="size-3.5" />
                </Link>
              </Button>
            </div>

            {loading ? (
              <div className="space-y-3 p-5">
                {Array.from({ length: 4 }).map((_, index) => (
                  <Skeleton key={index} className="h-12 w-full" />
                ))}
              </div>
            ) : recentAppointments.length === 0 ? (
              <div className="flex flex-col items-center gap-2 px-5 py-12 text-center text-muted-foreground">
                <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-primary">
                  <Inbox className="size-5" />
                </span>
                <p className="text-sm">No appointments booked yet.</p>
              </div>
            ) : (
              <ul className="divide-y">
                {recentAppointments.map((appointment, index) => (
                  <li
                    key={appointment.id}
                    className="flex items-center gap-3 px-5 py-3.5 transition-colors hover:bg-secondary/30"
                  >
                    <div
                      className={`flex size-9 shrink-0 items-center justify-center rounded-full ${avatarTones[index % avatarTones.length]}`}
                    >
                      <CalendarDays className="size-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-foreground">
                        {appointment.patientName || "Unknown patient"}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {appointment.doctorName || appointment.doctor || "Unassigned doctor"}
                        {" · "}
                        {formatDate(appointment.date)}
                        {appointment.time || appointment.from
                          ? ` · ${appointment.time || appointment.from}`
                          : ""}
                      </p>
                    </div>
                    <Badge
                      variant={statusVariant(appointment.status)}
                      className="shrink-0 capitalize"
                    >
                      {appointment.status || "unknown"}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-lg border border-peach-foreground/15 bg-peach/70 p-5">
            <div className="flex items-center gap-2 text-sm font-medium text-peach-foreground">
              <span className="flex size-7 items-center justify-center rounded-md bg-card/80">
                <Clock className="size-4" />
              </span>
              Pending approvals
            </div>
            {loading ? (
              <Skeleton className="mt-3 h-9 w-12" />
            ) : (
              <p className="mt-3 text-3xl font-semibold tracking-tight text-peach-foreground">
                {pendingCount}
              </p>
            )}
            <p className="mt-1 text-xs text-peach-foreground/80">
              Appointments waiting for confirmation.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-4 border-peach-foreground/20 bg-card/80 text-peach-foreground hover:bg-card hover:text-peach-foreground"
              asChild
            >
              <Link to="/admin/appointments">
                Review requests
                <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </div>

          <div className="rounded-lg border bg-card p-2 shadow-sm">
            <p className="px-3 pb-1 pt-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Quick links
            </p>
            <div className="space-y-0.5">
              {quickLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="group flex items-center gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-secondary/60"
                  >
                    <span
                      className={`flex size-8 shrink-0 items-center justify-center rounded-md ${link.tone}`}
                    >
                      <Icon className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-foreground">
                        {link.label}
                      </span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {link.description}
                      </span>
                    </span>
                    <ArrowRight className="size-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
