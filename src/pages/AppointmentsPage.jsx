import RowData from '@/components/RowData';
import dummyData from "@/dummyData.json";
import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';

const appointmentColumns = [
  { key: "patientName", label: "Patient" },
  {
    key: "doctorName",
    label: "Doctor",
    accessor: (appointment) => appointment.doctorName || appointment.doctor || "—",
  },
  { key: "date", label: "Date" },
  {
    key: "time",
    label: "Time",
    accessor: (appointment) => appointment.time || appointment.from || "—",
  },
  {
    key: "type",
    label: "Type",
    accessor: (appointment) => appointment.type || "—",
  },
  {
    key: "fees",
    label: "Fee",
    accessor: (appointment) => appointment.fees || "—",
  },
  { key: "status", label: "Status" },
];

const AppointmentsPage = () => {
  const { searchTerm, sortOption } = useOutletContext();
  const [appointments, setAppointments] = useState(dummyData.appointments);

  const filteredAppointments = useMemo(() => {
    let appointmentsList = appointments;

    if (searchTerm) {
      appointmentsList = appointmentsList.filter(appointment =>
        appointment.patientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        appointment.doctorName?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return appointmentsList;
  }, [searchTerm, appointments]);

  const sortedAppointments = useMemo(() => {
    const appointmentsList = [...filteredAppointments];

    switch (sortOption) {
      case "name-asc":
        return appointmentsList.sort((a, b) =>
          (a.patientName || "").localeCompare(b.patientName || "")
        );

      case "name-desc":
        return appointmentsList.sort((a, b) =>
          (b.patientName || "").localeCompare(a.patientName || "")
        );

      default:
        return appointmentsList;
    }
  }, [filteredAppointments, sortOption]);

  const handleAccept = (id) => {
    setAppointments(prev => prev.map(item => item.id === id ? { ...item, status: "accepted" } : item));
  }

  const handleCancel = (id) => {
    setAppointments(prev => prev.map(item => item.id === id ? { ...item, status: "canceled" } : item));
  }

  const pendingCount = appointments.filter(
    (appointment) => appointment.status?.toLowerCase() === "pending"
  ).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{appointments.length}</span>{" "}
          total appointments
        </p>
        <p className="text-sm text-muted-foreground">
          <span className="font-medium text-peach-foreground">{pendingCount}</span> pending approval
        </p>
      </div>

      <RowData
        columns={appointmentColumns}
        handleAccept={handleAccept}
        handleCancel={handleCancel}
        data={appointments}
        searchTerm={searchTerm}
        sortedData={sortedAppointments}
        filteredData={filteredAppointments}
      />
    </div>
  )
}

export default AppointmentsPage
