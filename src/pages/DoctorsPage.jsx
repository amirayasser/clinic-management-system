import DoctorForm from '@/components/forms/DoctorForm';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Dialog } from '@radix-ui/react-dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { getDoctors } from '@/services/firebaseService';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import DoctorPlaceholder from '@/assets/doctor-placeholder.svg';
import { ArrowRight, MapPin, Plus, Stethoscope } from 'lucide-react';

const DoctorsPage = () => {
  const { searchTerm, sortOption } = useOutletContext();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const doctorsData = await getDoctors();
        setDoctors(Array.isArray(doctorsData) ? doctorsData : []);
      } catch (error) {
        console.error('Error fetching doctors', error);
        setDoctors([]);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  const refreshDoctors = async () => {
    try {
      const doctorsData = await getDoctors();
      setDoctors(Array.isArray(doctorsData) ? doctorsData : []);
    } catch (error) {
      console.error('Error refreshing doctors', error);
    }
  };

  const filteredDoctors = useMemo(() => {
    let doctorsList = doctors;

    if (searchTerm) {
      doctorsList = doctorsList.filter(doctor =>
        doctor.name?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return doctorsList;
  }, [searchTerm, doctors]);

  const sortedDoctors = useMemo(() => {
    const doctorsList = [...filteredDoctors];

    switch (sortOption) {
      case "name-asc":
        return doctorsList.sort((a, b) =>
          (a.name || "").localeCompare(b.name || "")
        );

      case "name-desc":
        return doctorsList.sort((a, b) =>
          (b.name || "").localeCompare(a.name || "")
        );

      default:
        return doctorsList;
    }
  }, [filteredDoctors, sortOption]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{doctors.length}</span>{" "}
          doctor{doctors.length === 1 ? "" : "s"} on the team
        </p>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setDialogOpen(true)}>
              <Plus className="size-4" />
              Add doctor
            </Button>
          </DialogTrigger>
          <DialogContent className='max-h-[90dvh] overflow-auto'>
            <DialogHeader>
              <DialogTitle>Add doctor</DialogTitle>
            </DialogHeader>
            <DoctorForm
              onDialogClose={() => setDialogOpen(false)}
              onDoctorAdded={refreshDoctors}
            />
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="overflow-hidden rounded-lg border border-border/80 bg-card">
              <Skeleton className="aspect-[4/3] w-full rounded-none" />
              <div className="space-y-2 p-4">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
                <Skeleton className="h-3 w-full" />
              </div>
            </div>
          ))}
        </div>
      ) : sortedDoctors.length === 0 ? (
        <div className="rounded-lg border border-dashed border-primary/20 bg-card px-6 py-16 text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
            <Stethoscope className="size-6" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-foreground">
            {searchTerm ? "No doctors match your search" : "No doctors yet"}
          </h3>
          <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
            {searchTerm
              ? `No doctors matching “${searchTerm}”. Try a different name.`
              : "Add your first doctor to start building the clinic team."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {sortedDoctors.map((doctor) => (
            <button
              key={doctor.id}
              type="button"
              onClick={() => navigate(`/admin/doctors/profile/${doctor.id}`)}
              className="group flex h-full flex-col overflow-hidden rounded-lg border border-border/80 bg-card text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-secondary/40">
                {doctor.picture ? (
                  <img
                    src={doctor.picture}
                    alt={doctor.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-secondary/30 p-6">
                    <img
                      src={DoctorPlaceholder}
                      alt=""
                      className="h-full w-auto object-contain"
                    />
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-1.5 p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold leading-snug text-foreground">
                    Dr. {doctor.name}
                  </h3>
                  {doctor?.fees && (
                    <span className="shrink-0 text-sm font-medium text-foreground">
                      {doctor.fees}
                    </span>
                  )}
                </div>
                <Badge variant="secondary" className="w-fit font-normal">
                  {doctor.specialty || doctor.department || doctor.specialization || "Doctor"}
                </Badge>
                {doctor?.location && (
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="size-3.5 shrink-0" />
                    <span className="line-clamp-1">{doctor.location}</span>
                  </p>
                )}
                <div className="mt-auto flex items-center justify-between pt-3 text-xs font-medium text-primary">
                  <span>View profile</span>
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default DoctorsPage
