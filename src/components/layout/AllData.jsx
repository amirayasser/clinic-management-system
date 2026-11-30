import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CalendarDays, LayoutGrid, Search, Stethoscope, Users, X } from "lucide-react";
import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

const PAGE_META = {
  patients: {
    title: "Patients",
    description: "Manage patient records, contact details, and upcoming visits.",
    icon: Users,
  },
  doctors: {
    title: "Doctors",
    description: "Browse the clinical team, specialties, and weekly availability.",
    icon: Stethoscope,
  },
  appointments: {
    title: "Appointments",
    description: "Review new requests and keep the clinic schedule up to date.",
    icon: CalendarDays,
  },
};

const AllData = () => {
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("name-asc");

  const pathPart = location.pathname.split("/").filter(Boolean).pop() || "data";
  const meta = PAGE_META[pathPart] || {
    title: pathPart.charAt(0).toUpperCase() + pathPart.slice(1),
    description: "Manage the records in this section.",
  };
  const PageIcon = meta.icon || LayoutGrid;

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSortChange = (value) => {
    setSortOption(value);
  };

  return (
    <div className="w-full">
      <div className="mb-5 flex items-start gap-3">
        <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
          <PageIcon className="size-5" />
        </span>
        <div>
          <p className="eyebrow">Clinic</p>
          <h1 className="page-title mt-1">{meta.title}</h1>
          <p className="page-subtitle max-w-2xl">{meta.description}</p>
        </div>
      </div>

      <div className="mb-4 flex flex-col gap-3 rounded-lg border border-border/80 bg-card p-3 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder={`Search ${meta.title.toLowerCase()}...`}
            className="pl-9 pr-8"
            value={searchTerm}
            onChange={handleSearchChange}
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              className="absolute right-2 top-1/2 flex size-5 -translate-y-1/2 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              aria-label="Clear search"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

        <Select onValueChange={handleSortChange} value={sortOption}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name-asc">Name A → Z</SelectItem>
            <SelectItem value="name-desc">Name Z → A</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Outlet context={{ searchTerm, sortOption }} />
    </div>
  )
}

export default AllData
