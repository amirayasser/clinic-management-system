import { PatientForm } from "@/components/forms/PatientForm";
import RowData from "@/components/RowData";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { getPatients } from "@/services/firebaseService";
import { Inbox, Plus } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";

const patientColumns = [
  { key: "name", label: "Patient" },
  { key: "phone", label: "Phone" },
  { key: "location", label: "Location" },
  {
    key: "date",
    label: "Appointment",
    accessor: (patient) => patient.date || patient.appointmentDate || "—",
  },
  {
    key: "time",
    label: "Time",
    accessor: (patient) => patient.time || patient.appointmentTime || "—",
  },
  {
    key: "department",
    label: "Department",
    accessor: (patient) => patient.department || "—",
  },
];

const PatientsPage = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const patientsData = await getPatients();
        setPatients(Array.isArray(patientsData) ? patientsData : []);
      } catch (error) {
        console.error("Error fetching patients:", error);
        setPatients([]);
      } finally {
        setLoading(false);
      }
    };
    fetchPatients();
  }, []);

  const { searchTerm, sortOption } = useOutletContext();

  const filteredPatients = useMemo(() => {
    let patientsList = patients;

    if (searchTerm) {
      patientsList = patientsList.filter(patient =>
        patient.name?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return patientsList;
  }, [searchTerm, patients]);

  const sortedPatients = useMemo(() => {
    const patientsList = [...filteredPatients];

    switch (sortOption) {
      case "name-asc":
        return patientsList.sort((a, b) =>
          (a.name || "").localeCompare(b.name || "")
        );

      case "name-desc":
        return patientsList.sort((a, b) =>
          (b.name || "").localeCompare(a.name || "")
        );

      default:
        return patientsList;
    }
  }, [filteredPatients, sortOption]);

  const refreshPatients = async () => {
    const patientsData = await getPatients();
    setPatients(Array.isArray(patientsData) ? patientsData : []);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{patients.length}</span>{" "}
          patient{patients.length === 1 ? "" : "s"} on record
        </p>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setDialogOpen(true)}>
              <Plus className="size-4" />
              Add patient
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add patient</DialogTitle>
            </DialogHeader>
            <PatientForm onDialogClose={() => setDialogOpen(false)} onPatientAdded={refreshPatients} />
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="overflow-hidden rounded-lg border border-border/80 bg-card shadow-sm">
          <div className="border-b bg-secondary/30 px-4 py-3">
            <Skeleton className="h-4 w-32" />
          </div>
          <div className="space-y-3 p-4">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} className="h-11 w-full" />
            ))}
          </div>
        </div>
      ) : (
        <RowData
          columns={patientColumns}
          data={patients}
          searchTerm={searchTerm}
          sortedData={sortedPatients}
          filteredData={filteredPatients}
          emptyState={
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-primary">
                <Inbox className="size-5" />
              </span>
              <p className="text-sm">No patients available.</p>
              <p className="text-xs">Add a patient to get started.</p>
            </div>
          }
        />
      )}
    </div>
  );
};

export default PatientsPage;
