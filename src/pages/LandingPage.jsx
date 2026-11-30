import Hero from '@/components/portal/Hero'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import React, { useState, useEffect, useMemo } from 'react'
import DoctorPlace from '@/assets/doctor-placeholder.svg'
import { cn } from '@/lib/utils'
import { getAppointments, getDoctors } from '@/services/firebaseService'

const DAYS = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

const TIME_SLOTS = [
  { label: '8:00 AM', hour: 8 },
  { label: '9:00 AM', hour: 9 },
  { label: '10:00 AM', hour: 10 },
  { label: '11:00 AM', hour: 11 },
  { label: '12:00 PM', hour: 12 },
  { label: '1:00 PM', hour: 13 },
  { label: '2:00 PM', hour: 14 },
  { label: '3:00 PM', hour: 15 },
  { label: '4:00 PM', hour: 16 },
  { label: '5:00 PM', hour: 17 },
  { label: '6:00 PM', hour: 18 },
  { label: '7:00 PM', hour: 19 },
  { label: '8:00 PM', hour: 20 },
  { label: '9:00 PM', hour: 21 },
  { label: '10:00 PM', hour: 22 },
  { label: '11:00 PM', hour: 23 },
  { label: '12:00 AM', hour: 0 },
]

const displayTime = (apt) => {
  const timeVal = apt.from || apt.time || apt.appointmentTime
  if (!timeVal) return ''

  if (typeof timeVal?.toDate === 'function') {
    return timeVal.toDate().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
  }
  if (timeVal?.seconds) {
    return new Date(timeVal.seconds * 1000).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
  }
  if (timeVal instanceof Date && !isNaN(timeVal.getTime())) {
    return timeVal.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
  }

  if (typeof timeVal === 'string') {
    const str = timeVal.trim()
    if (/AM|PM/i.test(str)) {
      return str
    }
    const match24 = str.match(/^(\d{1,2}):(\d{2})/)
    if (match24) {
      let hour = parseInt(match24[1], 10)
      const min = match24[2]
      const ampm = hour >= 12 ? 'PM' : 'AM'
      hour = hour % 12 || 12
      return `${hour}:${min} ${ampm}`
    }
    return str
  }

  return ''
}

const toDate = (value) => {
  if (!value) return null
  if (typeof value?.toDate === 'function') return value.toDate()
  if (value?.seconds) return new Date(value.seconds * 1000)
  if (value instanceof Date && !isNaN(value.getTime())) return value
  if (typeof value === 'string') {
    // If it's a pure time string like "09:00", don't treat as date
    if (/^\d{1,2}:\d{2}/.test(value) && !value.includes('-') && !value.includes('/')) {
      return null
    }
    const d = new Date(value)
    if (!isNaN(d.getTime())) return d
  }
  return null
}

const getAppointmentDayIndex = (apt) => {
  const date = toDate(apt.date) || toDate(apt.appointmentDate) || toDate(apt.createdAt)
  if (!date || isNaN(date.getTime())) return -1
  const d = date.getDay()
  // DAYS = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
  // JS getDay(): 0 = Sun, 1 = Mon, 2 = Tue, 3 = Wed, 4 = Thu, 5 = Fri, 6 = Sat
  if (d === 6) return 0 // Saturday
  return d + 1 // Sun(0)->1, Mon(1)->2, Tue(2)->3, Wed(3)->4, Thu(4)->5, Fri(5)->6
}

const parseTimeToHour = (timeVal) => {
  if (!timeVal) return -1
  if (typeof timeVal?.toDate === 'function') return timeVal.toDate().getHours()
  if (timeVal?.seconds) return new Date(timeVal.seconds * 1000).getHours()
  if (timeVal instanceof Date && !isNaN(timeVal.getTime())) return timeVal.getHours()

  if (typeof timeVal !== 'string') return -1

  const str = timeVal.trim()
  const match12 = str.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i)
  if (match12) {
    let hour = parseInt(match12[1], 10)
    const ampm = match12[3].toUpperCase()
    if (ampm === 'PM' && hour !== 12) hour += 12
    if (ampm === 'AM' && hour === 12) hour = 0
    return hour
  }

  const match24 = str.match(/^(\d{1,2}):(\d{2})/)
  if (match24) {
    return parseInt(match24[1], 10)
  }

  return -1
}

const getAppointmentHour = (apt) => {
  return parseTimeToHour(apt.from || apt.time || apt.appointmentTime)
}

const DEPARTMENT_TONES = [
  'border-primary/15 bg-secondary/60',
  'border-mint-foreground/15 bg-mint/60',
  'border-lavender-foreground/15 bg-lavender/60',
  'border-peach-foreground/15 bg-peach/60',
]

const departmentTone = (value = '') => {
  let hash = 0
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) | 0
  }
  return DEPARTMENT_TONES[Math.abs(hash) % DEPARTMENT_TONES.length]
}

const LandingPage = () => {
  const [appointments, setAppointments] = useState([])
  const [doctors, setDoctors] = useState([])

  const fetchAppointments = () => {
    getAppointments().then(setAppointments).catch(console.error)
  }

  useEffect(() => {
    fetchAppointments()
    getDoctors().then(setDoctors).catch(console.error)
  }, [])

  const scheduleMap = useMemo(() => {
    const map = {}
    for (let d = 0; d < 7; d++) {
      map[d] = {}
      for (let s = 0; s < TIME_SLOTS.length; s++) {
        map[d][s] = []
      }
    }

    appointments.forEach((apt) => {
      const day = getAppointmentDayIndex(apt)
      const hour = getAppointmentHour(apt)
      if (day === -1 || hour === -1) return
      const slotIdx = TIME_SLOTS.findIndex((s) => s.hour === hour)
      if (slotIdx !== -1 && map[day] && map[day][slotIdx]) {
        map[day][slotIdx].push(apt)
      }
    })

    return map
  }, [appointments])

  return (
    <div>
      <Hero onAppointmentAdded={fetchAppointments} />
      <section className="container-page py-14 lg:py-16">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Availability</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
              Weekly clinic schedule
            </h2>
            <p className="page-subtitle max-w-xl">
              A live view of confirmed appointments across our specialists this
              week.
            </p>
          </div>
          <p className="text-xs text-muted-foreground">
            Times shown in clinic local time
          </p>
        </div>

        <div className="overflow-hidden rounded-lg border border-border/80 bg-card shadow-sm">
          <Table className="min-w-[880px]">
            <TableHeader>
              <TableRow className="bg-secondary/30 hover:bg-secondary/30">
                <TableHead className="w-24">Time</TableHead>
                {DAYS.map((day) => (
                  <TableHead key={day} className="min-w-[140px] text-center">
                    {day}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {TIME_SLOTS.map((slot, slotIdx) => (
                <TableRow key={slot.label}>
                  <TableCell className="whitespace-nowrap text-xs font-medium text-muted-foreground">
                    {slot.label}
                  </TableCell>
                  {DAYS.map((_, dayIdx) => {
                    const apts = scheduleMap[dayIdx]?.[slotIdx] || []
                    return (
                      <TableCell key={dayIdx} className="align-top p-1.5">
                        {apts.length > 0 && (
                          <div className="space-y-1">
                            {apts.map((apt) => {
                              const matchedDoctor = doctors.find(
                                (d) =>
                                  d.id === apt.doctorId ||
                                  d.id === apt.doctor ||
                                  d.name === apt.doctor
                              )
                              const doctorName =
                                apt.doctorName ||
                                (matchedDoctor ? matchedDoctor.name : apt.doctor || 'Doctor')
                              const departmentName =
                                apt.department ||
                                (matchedDoctor
                                  ? matchedDoctor.department || matchedDoctor.specialty
                                  : '')

                              return (
                                <div
                                  key={apt.id}
                                  className={cn(
                                    'rounded-md border p-2 transition-shadow hover:shadow-sm',
                                    departmentTone(departmentName)
                                  )}
                                >
                                  <div className="flex items-center gap-2">
                                    <img
                                      src={DoctorPlace}
                                      alt=""
                                      className="size-6 shrink-0 rounded-full border border-primary/15 bg-card object-cover"
                                    />
                                    <div className="min-w-0">
                                      <p className="truncate text-xs font-medium leading-tight text-foreground">
                                        {doctorName}
                                      </p>
                                      {departmentName && (
                                        <p className="truncate text-[10px] leading-tight text-muted-foreground">
                                          {departmentName}
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                  <div className="mt-1.5 inline-flex rounded bg-card px-1.5 py-0.5 text-[10px] font-medium text-primary ring-1 ring-inset ring-primary/15">
                                    {displayTime(apt)}
                                  </div>
                                </div>
                              )
                            })}
                          </div>
                        )}
                      </TableCell>
                    )
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="flex items-center gap-2 border-t bg-secondary/20 px-4 py-3 text-xs text-muted-foreground">
            <span className="size-2 rounded-sm bg-primary/50" />
            Each entry represents a booked appointment
          </div>
        </div>
      </section>
    </div>
  )
}

export default LandingPage

