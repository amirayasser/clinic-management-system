import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRight, MapPin, Search, SearchX, Star } from "lucide-react";
import DoctorPlaceholder from "@/assets/doctor-placeholder.svg";
import { getDoctors } from "@/services/firebaseService";

const initialFilters = {
    specialty: "",
    location: "",
    rating: 0,
    fees: "",
};

const DoctorsPortal = () => {
    const navigate = useNavigate();
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);

    // search and filter states
    const [searchTerm, setSearchTerm] = useState("");
    const [filters, setFilters] = useState(initialFilters);

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const doctorsData = await getDoctors();
                setDoctors(doctorsData);
            } catch (error) {
                console.error("Error fetching doctors:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDoctors();
    }, []);

    const specialties = useMemo(
        () =>
            Array.from(
                new Set(
                    doctors
                        .map((doctor) => doctor.specialty || doctor.department)
                        .filter(Boolean)
                )
            ).sort(),
        [doctors]
    );

    const hasActiveFilters =
        searchTerm.trim() !== "" ||
        filters.specialty !== "" ||
        filters.location !== "" ||
        filters.fees !== "";

    const updateFilter = (field, value) =>
        setFilters((prev) => ({ ...prev, [field]: value }));

    const clearFilters = () => {
        setSearchTerm("");
        setFilters(initialFilters);
    };

    // Filter and sort doctors
    const filteredAndSortedDoctors = useMemo(() => {
        let filtered = [...doctors];

        // Apply search
        if (searchTerm.trim()) {
            filtered = filtered.filter((doctor) =>
                doctor.name?.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Apply specialty filter
        if (filters.specialty) {
            filtered = filtered.filter(
                (doctor) =>
                    (doctor.specialty || doctor.department) === filters.specialty
            );
        }

        // Apply location filter
        if (filters.location) {
            filtered = filtered.filter((doctor) =>
                doctor.location?.toLowerCase().includes(filters.location.toLowerCase())
            );
        }

        // Apply rating filter
        if (filters.rating > 0) {
            filtered = filtered.filter(
                (doctor) => (doctor.rating || 0) >= filters.rating
            );
        }

        // Apply fees filter
        if (filters.fees) {
            filtered = filtered.filter((doctor) => {
                const doctorFees = doctor.fees || 0;
                if (filters.fees === "free") return doctorFees === 0;
                if (filters.fees === "under-500") return doctorFees > 0 && doctorFees <= 500;
                if (filters.fees === "500-1000") return doctorFees > 500 && doctorFees <= 1000;
                if (filters.fees === "1000-2000") return doctorFees > 1000 && doctorFees <= 2000;
                if (filters.fees === "over-2000") return doctorFees > 2000;
                return true;
            });
        }

        // Sort by relevance (default)
        return filtered;
    }, [doctors, searchTerm, filters]);

    return (
        <div className="min-h-screen bg-background">
            <div className="container-page py-10 lg:py-14">
                {/* Header */}
                <div className="max-w-2xl">
                    <p className="eyebrow">Find care</p>
                    <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                        Find the right doctor for you
                    </h1>
                    <p className="page-subtitle max-w-xl">
                        Browse trusted specialists across every department, then
                        choose a time that fits your schedule.
                    </p>
                </div>

                {/* Search and filters */}
                <div className="mt-8 rounded-lg border border-border/80 bg-card p-3 shadow-sm sm:p-4">
                    <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_0.9fr_auto]">
                        <div className="relative">
                            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                placeholder="Search doctors by name"
                                className="pl-9"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <Select
                            value={filters.specialty}
                            onValueChange={(value) => updateFilter("specialty", value)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="All specialties" />
                            </SelectTrigger>
                            <SelectContent>
                                {specialties.map((specialty) => (
                                    <SelectItem key={specialty} value={specialty}>
                                        {specialty}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        <Input
                            placeholder="Location"
                            value={filters.location}
                            onChange={(e) => updateFilter("location", e.target.value)}
                        />

                        <Select
                            value={filters.fees}
                            onValueChange={(value) => updateFilter("fees", value)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Any fee" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="free">Free</SelectItem>
                                <SelectItem value="under-500">Under 500</SelectItem>
                                <SelectItem value="500-1000">500 – 1,000</SelectItem>
                                <SelectItem value="1000-2000">1,000 – 2,000</SelectItem>
                                <SelectItem value="over-2000">Over 2,000</SelectItem>
                            </SelectContent>
                        </Select>

                        <Button
                            type="button"
                            variant="ghost"
                            className="justify-center md:col-span-2 lg:col-span-1"
                            onClick={clearFilters}
                            disabled={!hasActiveFilters}
                        >
                            Clear
                        </Button>
                    </div>
                </div>

                {/* Results */}
                <div className="mt-10">
                    <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <div className="flex items-center gap-2">
                                <h2 className="text-lg font-semibold text-foreground">
                                    {filteredAndSortedDoctors.length} doctor
                                    {filteredAndSortedDoctors.length !== 1 ? "s" : ""}
                                </h2>
                                <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-secondary-foreground">
                                    Care team
                                </span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                {searchTerm
                                    ? `Showing results for “${searchTerm}”`
                                    : "All listed specialists"}
                            </p>
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Sorted by relevance
                        </p>
                    </div>

                    {loading ? (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {Array.from({ length: 8 }).map((_, index) => (
                                <div
                                    key={index}
                                    className="overflow-hidden rounded-lg border border-border/80 bg-card"
                                >
                                    <Skeleton className="aspect-[4/3] w-full rounded-none" />
                                    <div className="space-y-2 p-4">
                                        <Skeleton className="h-4 w-3/4" />
                                        <Skeleton className="h-3 w-1/2" />
                                        <Skeleton className="h-3 w-full" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : filteredAndSortedDoctors.length > 0 ? (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {filteredAndSortedDoctors.map((doctor) => (
                                <button
                                    key={doctor.id}
                                    type="button"
                                    onClick={() => navigate(`/doctors/${doctor.id}`)}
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
                                                <span className="shrink-0 rounded-md bg-mint px-2 py-0.5 text-sm font-semibold text-mint-foreground">
                                                    {doctor.fees}
                                                </span>
                                            )}
                                        </div>
                                        <Badge
                                            variant="secondary"
                                            className="w-fit font-normal"
                                        >
                                            {doctor.specialty ||
                                                doctor.department ||
                                                doctor.specialization ||
                                                "Doctor"}
                                        </Badge>
                                        {doctor?.location && (
                                            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                                <MapPin className="size-3.5 shrink-0" />
                                                <span className="line-clamp-1">
                                                    {doctor.location}
                                                </span>
                                            </p>
                                        )}
                                        {doctor?.rating > 0 && (
                                            <p className="flex items-center gap-1 text-xs font-medium text-peach-foreground">
                                                <Star className="size-3.5 fill-current" />
                                                {doctor.rating}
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
                    ) : (
                        <div className="rounded-lg border border-dashed border-primary/20 bg-card px-6 py-16 text-center">
                            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
                                <SearchX className="size-6" />
                            </div>
                            <h3 className="mt-4 text-base font-semibold text-foreground">
                                No doctors found
                            </h3>
                            <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
                                {searchTerm
                                    ? `We couldn't find a doctor matching “${searchTerm}”. Try a different name or clear your filters.`
                                    : "No doctors match your current filters. Try widening your search."}
                            </p>
                            {hasActiveFilters && (
                                <Button
                                    variant="outline"
                                    className="mt-5"
                                    onClick={clearFilters}
                                >
                                    Clear filters
                                </Button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DoctorsPortal;
