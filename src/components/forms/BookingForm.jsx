import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { addAppointment, getBlockingAppointments, getDoctors } from "@/services/firebaseService";
import {
  CalendarCheck,
  CalendarDays,
  ClipboardList,
  Loader2,
  UserRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30",
  "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
  "17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30",
  "21:00", "21:30", "22:00"
];

const initialForm = {
  name: "",
  phone: "",
  email: "",
  doctor: "",
  from: "",
  age: "",
  gender: "",
  reason: "",
};

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const formatTimeSlot = (slot) => {
  if (!slot) return "";
  const [hourPart, minute = "00"] = slot.split(":");
  const hour = Number(hourPart);
  const suffix = hour >= 12 ? "PM" : "AM";
  return `${hour % 12 || 12}:${minute} ${suffix}`;
};

export const BookingForm = ({ onDialogClose, onAppointmentAdded }) => {
  const [date, setDate] = useState(undefined);
  const [form, setForm] = useState(initialForm);

  const [doctorsList, setDoctors] = useState([]);
  const [loadingDoctors, setLoadingDoctors] = useState(true);

  const today = new Date();
  const dayName = days[today.getDay()];

  const [, setAvailableDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [, setBlockingAppointments] = useState([]);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const doctorsData = await getDoctors();
        setDoctors(doctorsData);
      } catch (error) {
        console.error("Error fetching doctors:", error);
      } finally {
        setLoadingDoctors(false);
      }
    };

    fetchDoctors();
  }, []);

  useEffect(() => {
    if (!loadingDoctors) {
      setAvailableDoctors(doctorsList
        ?.filter(doctor => doctor?.schedule?.[dayName]?.active === true)
        .map(doctor => ({
          dayName,
          doctor: doctor?.name,
          from: doctor?.schedule?.[dayName].startTime,
          id: doctor?.id
        })));
    }
  }, [loadingDoctors, doctorsList, dayName]);


  useEffect(() => {
    let ignore = false;
    const fetchBlockingAppointments = async (doctorId, selectedDate) => {
      if (!doctorId || !selectedDate) {
        setBlockingAppointments([])
      } else {
        try {
          const res = await getBlockingAppointments(doctorId, selectedDate);
          if (!ignore) {
            setBlockingAppointments(res)
          }
        } catch (error) {
          console.error("Error fetching blocking appointments:", error);
        }
      }
    };
    fetchBlockingAppointments(selectedDoctor?.id, date)
    return () => {
      ignore = true;
    }
  }, [selectedDoctor?.id, date])

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date) {
      toast.error("Please select a date for your appointment.");
      return;
    }
    if (!form.from) {
      toast.error("Please select a time slot.");
      return;
    }

    const appointmentPayload = {
      ...form,
      patientName: form.name,
      doctor: selectedDoctor?.name || form.doctor,
      doctorName: selectedDoctor?.name || form.doctor,
      doctorId: selectedDoctor?.id || form.doctor,
      department: selectedDoctor?.department || "",
      time: form.from,
      from: form.from,
      date,
      status: "pending",
      createdAt: new Date(),
    };

    addAppointment(appointmentPayload)
      .then(() => {
        toast.success("Appointment booked successfully!");
        setForm(initialForm);
        setDate(undefined);
        setSelectedDoctor(null);
        if (onDialogClose) {
          onDialogClose();
        }
        if (onAppointmentAdded) {
          onAppointmentAdded();
        }
      })
      .catch((error) => {
        console.error("Error booking appointment:", error);
        toast.error("Failed to book appointment. Please try again.");
      });
  };

  const doctorScheduleLabel =
    selectedDoctor?.from && selectedDoctor?.to
      ? `${formatTimeSlot(selectedDoctor.from)} – ${formatTimeSlot(selectedDoctor.to)}`
      : null;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <span className="flex size-7 items-center justify-center rounded-full bg-secondary text-[11px] font-semibold text-primary">
            1
          </span>
          <UserRound className="size-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Patient details</h3>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="name">Full name</Label>
            <Input
              id="name"
              placeholder="John Doe"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone number</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="(555) 123-4567"
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="john@example.com"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="age">Age</Label>
            <Input
              id="age"
              type="number"
              placeholder="25"
              value={form.age}
              onChange={(e) => handleChange("age", e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="gender">Gender</Label>
            <Select
              onValueChange={(v) => handleChange("gender", v)}
              value={form.gender}
            >
              <SelectTrigger id="gender">
                <SelectValue placeholder="Select gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      <div className="h-px bg-border" />

      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <span className="flex size-7 items-center justify-center rounded-full bg-mint text-[11px] font-semibold text-mint-foreground">
            2
          </span>
          <CalendarDays className="size-4 text-mint-foreground" />
          <h3 className="text-sm font-semibold text-foreground">Appointment</h3>
        </div>

        <div className="space-y-2">
          <Label htmlFor="doctor">Doctor</Label>
          <Select
            onValueChange={(v) => {
              handleChange("doctor", v);
              handleChange("from", "");
              const rawDoctor = doctorsList?.find((d) => d.id == v);
              if (rawDoctor) {
                setSelectedDoctor({
                  id: rawDoctor.id,
                  name: rawDoctor.name,
                  department: rawDoctor.department || rawDoctor.specialty || "",
                  from: rawDoctor.schedule?.[dayName]?.active ? rawDoctor.schedule?.[dayName]?.startTime : undefined,
                  to: rawDoctor.schedule?.[dayName]?.active ? rawDoctor.schedule?.[dayName]?.endTime : undefined,
                  schedule: rawDoctor.schedule
                });
              } else {
                setSelectedDoctor(null);
              }
            }}
            value={form.doctor}
          >
            <SelectTrigger id="doctor">
              <SelectValue placeholder="Choose a doctor" />
            </SelectTrigger>
            <SelectContent>
              {loadingDoctors ? (
                <div className="flex items-center justify-center gap-2 py-3 text-sm text-muted-foreground">
                  <Loader2 className="size-4 animate-spin" />
                  Loading doctors…
                </div>
              ) : (
                doctorsList?.map((doctor) => (
                  <SelectItem key={doctor.id} value={doctor?.id}>
                    <span className="flex w-full items-center justify-between gap-3">
                      <span className="truncate">{doctor?.name}</span>
                      <span className="shrink-0 text-xs text-muted-foreground">
                        {doctor?.department || doctor?.specialty}
                      </span>
                    </span>
                  </SelectItem>
                ))
              )}
            </SelectContent>
          </Select>

          {selectedDoctor && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-md border border-primary/15 bg-secondary/50 px-3 py-2 text-xs text-secondary-foreground/80">
              <span className="font-medium text-foreground">
                {selectedDoctor.name}
              </span>
              {selectedDoctor.department && <span>{selectedDoctor.department}</span>}
              {doctorScheduleLabel && <span>{doctorScheduleLabel}</span>}
            </div>
          )}
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_260px]">
          <div className="space-y-2">
            <Label>Date</Label>
            <div className="rounded-lg border border-primary/15 bg-secondary/40 p-2">
              <Calendar
                mode="single"
                selected={date}
                onSelect={(newDate) => {
                  setDate(newDate);
                  handleChange("from", "");
                }}
                disabled={(d) => {
                  const todayDate = new Date();
                  todayDate.setHours(0, 0, 0, 0);
                  if (d < todayDate) return true;

                  if (selectedDoctor) {
                    const dName = days[d.getDay()];
                    const scheduleKey = Object.keys(selectedDoctor?.schedule || {}).find(
                      (k) => k.toLowerCase() === dName.toLowerCase()
                    );
                    const isActive = scheduleKey ? selectedDoctor.schedule[scheduleKey]?.active : false;
                    if (!isActive) return true;
                  }
                  return false;
                }}
                className="mx-auto bg-transparent"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="time">Time</Label>
            <Select
              onValueChange={(v) => handleChange("from", v)}
              value={form.from}
            >
              <SelectTrigger id="time">
                <SelectValue placeholder="Pick a time" />
              </SelectTrigger>
              <SelectContent>
                {(() => {
                  if (selectedDoctor == null) {
                    return <SelectItem value="none" disabled>Select a doctor first</SelectItem>;
                  }
                  if (!date) {
                    return <SelectItem value="none" disabled>Select a date first</SelectItem>;
                  }

                  const selectedDayName = days[date.getDay()];
                  const scheduleKey = Object.keys(selectedDoctor.schedule || {}).find(
                    k => k.toLowerCase() === selectedDayName.toLowerCase()
                  );
                  const daySchedule = scheduleKey ? selectedDoctor.schedule[scheduleKey] : null;

                  if (daySchedule?.active && daySchedule.startTime && daySchedule.endTime) {
                    let startIndex = timeSlots.indexOf(daySchedule.startTime);
                    const endIndex = timeSlots.indexOf(daySchedule.endTime);

                    if (startIndex !== -1 && endIndex !== -1) {
                      const todayDate = new Date();
                      todayDate.setHours(0, 0, 0, 0);

                      if (date.getTime() === todayDate.getTime()) {
                        const currentHour = new Date().getHours();
                        const currentMinute = new Date().getMinutes();
                        const currentTimeStr = `${currentHour.toString().padStart(2, '0')}:${currentMinute.toString().padStart(2, '0')}`;

                        const firstAvailableIndex = timeSlots.findIndex(slot => slot >= currentTimeStr);
                        if (firstAvailableIndex !== -1 && firstAvailableIndex > startIndex) {
                          startIndex = firstAvailableIndex;
                        }
                      }

                      if (startIndex >= endIndex) {
                        return <SelectItem value="none" disabled>No remaining slots today</SelectItem>;
                      }

                      return timeSlots.slice(startIndex, endIndex).map((slot) => (
                        <SelectItem key={slot} value={slot}>
                          {formatTimeSlot(slot)}
                        </SelectItem>
                      ));
                    }
                  }
                  return <SelectItem value="none" disabled>Dr. {selectedDoctor.name} is not available on this day</SelectItem>;
                })()}
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Times are shown in the clinic&apos;s local time.
            </p>
          </div>
        </div>
      </section>

      <div className="h-px bg-border" />

      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <span className="flex size-7 items-center justify-center rounded-full bg-lavender text-[11px] font-semibold text-lavender-foreground">
            3
          </span>
          <ClipboardList className="size-4 text-lavender-foreground" />
          <h3 className="text-sm font-semibold text-foreground">Visit details</h3>
        </div>
        <div className="space-y-2">
          <Label htmlFor="reason">Reason for visit</Label>
          <Textarea
            id="reason"
            placeholder="Briefly describe your symptoms or reason for the visit..."
            rows={3}
            value={form.reason}
            onChange={(e) => handleChange("reason", e.target.value)}
          />
        </div>
      </section>

      {(date || form.from) && (
        <div className="flex flex-col gap-2 rounded-lg border border-primary/20 bg-secondary/60 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-md bg-card text-primary shadow-sm">
              <CalendarCheck className="size-4" />
            </span>
            <div>
              <p className="text-xs font-medium text-secondary-foreground">
                Your appointment
              </p>
              <p className="text-sm text-muted-foreground">
                {date
                  ? date.toLocaleDateString(undefined, {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })
                  : "Choose a date"}
                {form.from ? ` · ${formatTimeSlot(form.from)}` : ""}
              </p>
            </div>
          </div>
          {selectedDoctor && (
            <p className="text-xs font-medium text-secondary-foreground">
              Dr. {selectedDoctor.name}
            </p>
          )}
        </div>
      )}

      <Button type="submit" size="lg" className="w-full">
        <CalendarCheck className="size-4" />
        Confirm booking
      </Button>
    </form>
  );
};

export default BookingForm;
