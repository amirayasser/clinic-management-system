import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious
} from "@/components/ui/pagination";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { Inbox, SearchX } from "lucide-react";
import { Fragment, useMemo, useState } from 'react';
import ActionsBtns from "./ActionsBtns";
import { Badge } from "./ui/badge";

const HIDDEN_KEYS = new Set([
  "id",
  "patientId",
  "doctorId",
  "createdAt",
  "updatedAt",
  "picture",
  "img",
]);

const formatKey = (key) =>
  key
    .replace(/_/g, " ")
    .replace(/([A-Z])/g, " $1")
    .trim();

const formatCellValue = (value) => {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "object") {
    if (typeof value.toDate === "function") {
      return value.toDate().toLocaleDateString();
    }
    if (value.seconds) {
      return new Date(value.seconds * 1000).toLocaleDateString();
    }
    return "—";
  }
  return value;
};

const statusVariant = (value) => {
  const status = String(value).toLowerCase();
  if (["accepted", "confirmed", "completed", "active"].includes(status)) return "success";
  if (["pending", "requested", "waiting", "scheduled"].includes(status)) return "warning";
  if (["canceled", "cancelled", "rejected", "declined"].includes(status)) return "danger";
  return "secondary";
};

const RowData = ({
  data = [],
  searchTerm = "",
  sortedData = [],
  filteredData = [],
  handleAccept,
  handleCancel,
  onView,
  emptyState,
  columns,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const handleRowPerPage = (num) => {
    setRowsPerPage(num);
    setCurrentPage(1);
  };

  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const activePage = Math.min(currentPage, totalPages || 1);

  const totalData = filteredData.length;
  const toNo = Math.min(activePage * rowsPerPage, totalData);
  const fromNo =
    totalData === 0
      ? 0
      : (activePage - 1) * rowsPerPage + 1;

  const isEmptyState = data.length === 0;

  const isNoResults =
    data.length > 0 &&
    filteredData.length === 0;

  const isNormalList =
    filteredData.length > 0;

  const hasActions = Boolean(handleAccept || handleCancel || onView);

  const derivedColumns = useMemo(() => {
    if (!data || data.length === 0) return [];
    const keys = new Set();
    data.forEach(item => Object.keys(item).forEach(key => keys.add(key)));
    return Array.from(keys)
      .filter((key) => !HIDDEN_KEYS.has(key))
      .map((key) => ({ key, label: formatKey(key) }));
  }, [data]);

  const visibleColumns = columns?.length ? columns : derivedColumns;

  const paginatedData = useMemo(() => {
    const start = (activePage - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    return sortedData.slice(start, end);
  }, [activePage, sortedData, rowsPerPage]);

  const handleNext = () => {
    if (activePage * rowsPerPage < filteredData.length) {
      setCurrentPage(activePage + 1);
    }
  };

  const handlePrev = () => {
    if (activePage > 1) {
      setCurrentPage(activePage - 1);
    }
  };

  function getPages(page, total) {
    const pages = new Set([
      1,
      page - 1,
      page,
      page + 1,
      total
    ]);

    return [...pages]
      .filter(p => p > 0 && p <= total)
      .sort((a, b) => a - b);
  }

  const pages = getPages(activePage, totalPages);
  const colSpan = visibleColumns.length + (hasActions ? 1 : 0);

  const getCellValue = (item, column) => {
    if (column.accessor) return column.accessor(item);
    return item[column.key];
  };

  return (
    <div className="overflow-hidden rounded-lg border border-border/80 bg-card shadow-sm">
      <Table>
        <TableHeader>
          <TableRow className="bg-secondary/30 hover:bg-secondary/30">
            {visibleColumns.map((column, index) => (
              <TableHead
                key={column.key}
                className={cn(index === 0 && "min-w-[160px]", column.className)}
              >
                {column.label}
              </TableHead>
            ))}
            {hasActions && (
              <TableHead className="w-[120px] text-right">Actions</TableHead>
            )}
          </TableRow>
        </TableHeader>
        <TableBody>
          {isNoResults ? (
            <TableRow className="hover:bg-transparent">
              <TableCell className="py-12 text-center" colSpan={colSpan}>
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-primary">
                    <SearchX className="size-5" />
                  </span>
                  <p className="text-sm">
                    No results for{" "}
                    <span className="rounded bg-secondary px-1.5 py-0.5 font-medium text-secondary-foreground">
                      {searchTerm}
                    </span>
                  </p>
                </div>
              </TableCell>
            </TableRow>
          ) : isEmptyState ? (
            <TableRow className="hover:bg-transparent">
              <TableCell className="py-12 text-center" colSpan={colSpan}>
                {emptyState || (
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-primary">
                      <Inbox className="size-5" />
                    </span>
                    <p className="text-sm">No data available.</p>
                  </div>
                )}
              </TableCell>
            </TableRow>
          ) : (
            paginatedData.map((item) => (
              <TableRow key={item.id}>
                {visibleColumns.map((column, index) => {
                  const rawValue = getCellValue(item, column);
                  const isStatus = column.key === "status";

                  return (
                    <TableCell
                      key={column.key}
                      className={cn(
                        index === 0 && "font-medium text-foreground",
                        column.className
                      )}
                    >
                      {isStatus ? (
                        <Badge
                          variant={statusVariant(rawValue)}
                          className="capitalize"
                        >
                          {formatCellValue(rawValue)}
                        </Badge>
                      ) : (
                        <span
                          className={cn(
                            index === 0 ? "text-foreground" : "text-muted-foreground"
                          )}
                        >
                          {formatCellValue(rawValue)}
                        </span>
                      )}
                    </TableCell>
                  );
                })}
                {hasActions && (
                  <TableCell>
                    <ActionsBtns
                      handleAccept={handleAccept}
                      handleCancel={handleCancel}
                      onView={onView}
                      item={item}
                    />
                  </TableCell>
                )}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {isNormalList && (
        <div className="flex flex-col gap-3 border-t bg-secondary/20 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Showing{" "}
            <span className="font-medium text-foreground">
              {fromNo}–{toNo}
            </span>{" "}
            of <span className="font-medium text-foreground">{totalData}</span>
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Rows</span>
              <Select
                value={rowsPerPage.toString()}
                onValueChange={(value) => handleRowPerPage(Number(value))}
              >
                <SelectTrigger className="h-8 w-[70px]" aria-label="Rows per page">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent align="start">
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="15">15</SelectItem>
                  <SelectItem value="20">20</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Pagination className="mx-0 w-auto justify-end">
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href={`#page-${activePage > 1 ? activePage - 1 : activePage}`}
                    onClick={handlePrev}
                    className={cn(
                      "h-8 px-2.5",
                      activePage === 1 && "pointer-events-none opacity-50"
                    )}
                  />
                </PaginationItem>
                {pages.map((page, i) => {
                  const prevPage = pages[i - 1];

                  return (
                    <Fragment key={page}>
                      {prevPage && page - prevPage > 1 && (
                        <PaginationItem>
                          <span className="flex size-8 items-center justify-center text-muted-foreground">
                            …
                          </span>
                        </PaginationItem>
                      )}

                      <PaginationItem>
                        <PaginationLink
                          isActive={activePage === page}
                          className={cn(
                            "size-8 rounded-md",
                            activePage === page && "border-primary/30 bg-secondary text-secondary-foreground"
                          )}
                          onClick={() => setCurrentPage(page)}
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    </Fragment>
                  );
                })}
                <PaginationItem>
                  <PaginationNext
                    href={`#page-${activePage < totalPages ? activePage + 1 : activePage}`}
                    onClick={handleNext}
                    className={cn(
                      "h-8 px-2.5",
                      activePage >= totalPages && "pointer-events-none opacity-50"
                    )}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </div>
      )}
    </div>
  )
}

export default RowData
