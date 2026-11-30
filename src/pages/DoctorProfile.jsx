import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom'
import { doc, getDoc, getFirestore } from 'firebase/firestore';
import dummyData from "@/dummyData.json";
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import DoctorPlaceholder from '@/assets/doctor-placeholder.svg';
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  DollarSign,
  Loader2,
  Mail,
  MapPin,
  Medal,
  Phone,
  Star,
  Stethoscope,
} from 'lucide-react';

const Stat = (props) => {
  const Icon = props.icon;

  return (
    <div className="flex min-w-[160px] flex-1 items-center gap-3 bg-card p-4">
      <div className={`flex size-9 shrink-0 items-center justify-center rounded-md ${props.tone || "bg-secondary text-primary"}`}>
        <Icon className="size-4" />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          {props.label}
        </p>
        <p className="truncate text-sm font-semibold text-foreground">{props.value}</p>
      </div>
    </div>
  );
};

const DoctorProfile = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [doctor, setDoctor] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDoctor = async () => {
      setLoading(true)
      try {
        const db = getFirestore()
        const docSnap = await getDoc(doc(db, 'doctors', id))
        if (docSnap.exists()) {
          setDoctor({ id: docSnap.id, ...docSnap.data() })
        } else {
          const dummy = dummyData.doctors.find(d => d.id === id)
          setDoctor(dummy || null)
        }
      } catch {
        const dummy = dummyData.doctors.find(d => d.id === id)
        setDoctor(dummy || null)
      } finally {
        setLoading(false)
      }
    }
    fetchDoctor()
  }, [id])

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="size-7 animate-spin text-primary" />
      </div>
    )
  }

  if (!doctor) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
          <Stethoscope className="size-6" />
        </div>
        <div>
          <p className="text-lg font-semibold text-foreground">Doctor not found</p>
          <p className="mt-1 text-sm text-muted-foreground">
            The profile you are looking for may have moved or is no longer available.
          </p>
        </div>
        <Button variant="outline" onClick={() => navigate('/doctors')}>
          <ArrowLeft className="mr-2 size-4" /> Back to doctors
        </Button>
      </div>
    )
  }

  const {
    name,
    specialty,
    department,
    specialization,
    fees,
    location,
    address,
    phone,
    email,
    bio,
    img,
    picture,
    timeTables,
    schedule,
    experience,
    ratings,
    gender,
  } = doctor

  const dayOrder = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

  const displaySpecialty = specialty || department || specialization || 'General Practitioner'
  const displayImg = img || picture || DoctorPlaceholder
  const hasPhoto = Boolean(img || picture)
  const displayLocation = location || address || ''

  const scheduleEntries = (() => {
    const raw = timeTables || schedule || []
    if (Array.isArray(raw)) return raw
    if (typeof raw === 'object' && raw !== null) {
      return dayOrder
        .filter(day => raw[day]?.active)
        .map(day => `${day}: ${raw[day].startTime} - ${raw[day].endTime}`)
    }
    return []
  })()

  const stats = [
    experience && {
      icon: Medal,
      label: 'Experience',
      value: experience,
      tone: 'bg-secondary text-primary',
    },
    ratings && {
      icon: Star,
      label: 'Rating',
      value: `${ratings} / 5`,
      tone: 'bg-peach text-peach-foreground',
    },
    fees && {
      icon: DollarSign,
      label: 'Consultation fee',
      value: fees,
      tone: 'bg-mint text-mint-foreground',
    },
    displayLocation && {
      icon: MapPin,
      label: 'Location',
      value: displayLocation,
      tone: 'bg-lavender text-lavender-foreground',
    },
    scheduleEntries.length > 0 && {
      icon: Clock,
      label: 'Availability',
      value: `${scheduleEntries.length} day${scheduleEntries.length > 1 ? 's' : ''} per week`,
      tone: 'bg-secondary text-primary',
    },
  ].filter(Boolean)

  return (
    <div className="min-h-screen bg-background">
      <div className="container-page max-w-5xl py-8">
        <Button variant="ghost" size="sm" onClick={() => navigate('/doctors')} className="-ml-2 mb-5">
          <ArrowLeft className="mr-2 size-4" /> Back to doctors
        </Button>

        {/* Header */}
        <Card className="overflow-hidden">
          <div className="flex h-1.5">
            <span className="flex-1 bg-primary" />
            <span className="flex-1 bg-emerald-400" />
            <span className="flex-1 bg-violet-400" />
            <span className="flex-1 bg-orange-300" />
          </div>
          <CardContent className="p-5 sm:p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="size-24 shrink-0 overflow-hidden rounded-lg border border-border/80 bg-secondary/40">
                {hasPhoto ? (
                  <img src={displayImg} alt={name} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center p-2">
                    <img src={DoctorPlaceholder} alt="" className="h-full w-full object-contain" />
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                      Dr. {name}
                    </h1>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <Badge variant="secondary" className="gap-1 font-normal">
                        <Stethoscope className="size-3" /> {displaySpecialty}
                      </Badge>
                      {gender && (
                        <Badge variant="outline" className="font-normal capitalize">
                          {gender}
                        </Badge>
                      )}
                    </div>
                    {displayLocation && (
                      <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="size-4 shrink-0" />
                        <span className="line-clamp-1">{displayLocation}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {phone && (
                      <Button variant="outline" size="sm" asChild>
                        <a href={`tel:${phone}`}>
                          <Phone className="size-4" /> Call
                        </a>
                      </Button>
                    )}
                    {email && (
                      <Button size="sm" asChild>
                        <a href={`mailto:${email}`}>
                          <Mail className="size-4" /> Email
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick stats */}
        {stats.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-px overflow-hidden rounded-lg border bg-border shadow-sm">
            {stats.map((stat) => (
              <Stat key={stat.label} {...stat} />
            ))}
          </div>
        )}

        {/* Main content */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="space-y-5 lg:col-span-2">
            {bio && (
              <Card>
                <CardContent className="p-5 sm:p-6">
                  <div className="flex items-center gap-2">
                    <Stethoscope className="size-4 text-primary" />
                    <h2 className="section-heading">Overview</h2>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {bio}
                  </p>
                </CardContent>
              </Card>
            )}

            {scheduleEntries.length > 0 && (
              <Card>
                <CardContent className="p-5 sm:p-6">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="size-4 text-emerald-600" />
                    <h2 className="section-heading">Working hours</h2>
                  </div>
                  <div className="mt-4 space-y-2">
                    {scheduleEntries.map((entry, i) => {
                      const [day, ...rest] = entry.includes(':') ? entry.split(/:(.+)/) : [entry, '']
                      const time = rest.join('').trim()
                      return (
                        <div
                          key={i}
                          className="flex items-center justify-between gap-4 rounded-md border border-border/70 bg-secondary/30 px-3 py-2.5"
                        >
                          <p className="text-sm font-medium text-foreground">{day}</p>
                          {time && (
                            <p className="text-xs text-muted-foreground">{time}</p>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-5">
            <Card>
              <CardContent className="p-5 sm:p-6">
                <h2 className="section-heading">Contact information</h2>
                <div className="mt-4 space-y-4">
                  {phone && (
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
                        <Phone className="size-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                          Phone
                        </p>
                        <a href={`tel:${phone}`} className="text-sm font-medium text-foreground hover:text-primary">
                          {phone}
                        </a>
                      </div>
                    </div>
                  )}
                  {email && (
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-mint text-mint-foreground">
                        <Mail className="size-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                          Email
                        </p>
                        <a href={`mailto:${email}`} className="break-all text-sm font-medium text-foreground hover:text-primary">
                          {email}
                        </a>
                      </div>
                    </div>
                  )}
                  {displayLocation && (
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-lavender text-lavender-foreground">
                        <MapPin className="size-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                          Location
                        </p>
                        <p className="text-sm font-medium text-foreground">{displayLocation}</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-5 sm:p-6">
                <h2 className="section-heading">Department</h2>
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-lavender text-lavender-foreground">
                    <Stethoscope className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground">{displaySpecialty}</p>
                    <p className="text-xs text-muted-foreground">
                      Specialist care at DocBook
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DoctorProfile
