"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Loader2,
  Plus,
  Search,
  Target,
  UserRoundCheck,
} from "lucide-react";

import type { Application } from "@/lib/types";
import { useApplications } from "@/hooks/use-applications";
import { ApplicationStatusBadge } from "@/components/application/application-status-badge";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const DAILY_APPLICATION_GOAL = 5;

function formatDate(value?: string) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function formatWorkType(value?: string) {
  if (!value) return "—";

  const labels: Record<string, string> = {
    remote: "Remote",
    hybrid: "Hybrid",
    onsite: "Onsite",
  };

  return labels[value] ?? value;
}

function isToday(dateValue?: string) {
  if (!dateValue) return false;

  const date = new Date(dateValue);
  const today = new Date();

  return (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  );
}

function hasReferral(application: Application) {
  return Boolean(
    application.referral &&
      "id" in application.referral &&
      application.referral.id
  );
}

function ReferralIcon({ application }: { application: Application }) {
  if (!hasReferral(application)) {
    return null;
  }

  return (
    <span
      title="Referred application"
      className="inline-flex shrink-0 items-center rounded-full border bg-muted/50 px-1.5 py-0.5 text-muted-foreground"
    >
      <UserRoundCheck className="h-3.5 w-3.5" />
    </span>
  );
}

type ApplicationRowProps = {
  application: Application;
};

function ApplicationRow({ application }: ApplicationRowProps) {
  return (
    <TableRow>
      <TableCell className="w-[220px] font-medium">
        <div className="flex items-center gap-2">
          <span className="line-clamp-2">
            {application.company_name ?? application.company}
          </span>

          <ReferralIcon application={application} />
        </div>
      </TableCell>

      <TableCell className="min-w-[420px]">
        <div className="flex flex-col">
          <span className="font-medium">{application.role_title}</span>

          {application.job_url && (
            <a
              href={application.job_url}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex w-fit items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
            >
              View posting
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </TableCell>

      <TableCell className="w-[220px] max-w-[220px] truncate">
        {application.job_id || "—"}
      </TableCell>

      <TableCell className="w-[140px]">
        <ApplicationStatusBadge status={application.status} />
      </TableCell>

      <TableCell className="w-[180px] max-w-[180px] truncate">
        {application.location || "—"}
      </TableCell>

      <TableCell className="w-[140px]">
        {formatWorkType(application.work_type)}
      </TableCell>

      <TableCell className="w-[150px]">
        {formatDate(application.date_applied)}
      </TableCell>

      <TableCell className="w-[150px]">
        {formatDate(application.updated_at)}
      </TableCell>

      <TableCell className="w-[110px]">
        <Button asChild variant="outline" size="sm">
          <Link href={`/applications/${application.id}`}>View</Link>
        </Button>
      </TableCell>
    </TableRow>
  );
}

function ApplicationMobileCard({ application }: ApplicationRowProps) {
  return (
    <div className="rounded-xl border bg-background p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <p className="truncate font-semibold">
              {application.company_name ?? application.company}
            </p>

            <ReferralIcon application={application} />
          </div>

          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
            {application.role_title}
          </p>
        </div>

        <div className="shrink-0">
          <ApplicationStatusBadge status={application.status} />
        </div>
      </div>

      <div className="mt-4 grid gap-2 text-sm">
        <div className="flex justify-between gap-4">
          <span className="text-muted-foreground">Req ID</span>
          <span className="max-w-[60%] truncate text-right font-medium">
            {application.job_id || "—"}
          </span>
        </div>

        <div className="flex justify-between gap-4">
          <span className="text-muted-foreground">Location</span>
          <span className="max-w-[60%] truncate text-right font-medium">
            {application.location || "—"}
          </span>
        </div>

        <div className="flex justify-between gap-4">
          <span className="text-muted-foreground">Work Type</span>
          <span className="text-right font-medium">
            {formatWorkType(application.work_type)}
          </span>
        </div>

        <div className="flex justify-between gap-4">
          <span className="text-muted-foreground">Applied</span>
          <span className="text-right font-medium">
            {formatDate(application.date_applied)}
          </span>
        </div>

        <div className="flex justify-between gap-4">
          <span className="text-muted-foreground">Updated</span>
          <span className="text-right font-medium">
            {formatDate(application.updated_at)}
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <Button asChild variant="outline" size="sm" className="flex-1">
          <Link href={`/applications/${application.id}`}>View</Link>
        </Button>

        {application.job_url && (
          <Button asChild variant="ghost" size="sm" className="flex-1">
            <a href={application.job_url} target="_blank" rel="noreferrer">
              Posting
              <ExternalLink className="ml-2 h-3 w-3" />
            </a>
          </Button>
        )}
      </div>
    </div>
  );
}

export function ApplicationTable() {
  const { applications, isLoading, error } = useApplications();
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const applicationsAppliedToday = useMemo(() => {
    return applications.filter((application) =>
      isToday(application.date_applied)
    ).length;
  }, [applications]);

  const dailyGoalProgress = Math.min(
    (applicationsAppliedToday / DAILY_APPLICATION_GOAL) * 100,
    100
  );

  const filteredApplications = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return applications;
    }

    return applications.filter((application) => {
      return [
        application.company_name,
        application.company,
        application.role_title,
        application.job_id,
        application.location,
        application.work_type,
        application.status,
      ]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query));
    });
  }, [applications, searchQuery]);

  const totalPages = Math.max(
    Math.ceil(filteredApplications.length / pageSize),
    1
  );

  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedApplications = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;

    return filteredApplications.slice(startIndex, endIndex);
  }, [filteredApplications, safeCurrentPage, pageSize]);

  const startResult =
    filteredApplications.length === 0
      ? 0
      : (safeCurrentPage - 1) * pageSize + 1;

  const endResult = Math.min(
    safeCurrentPage * pageSize,
    filteredApplications.length
  );

  function handleSearchChange(value: string) {
    setSearchQuery(value);
    setCurrentPage(1);
  }

  function handlePageSizeChange(value: string) {
    setPageSize(Number(value));
    setCurrentPage(1);
  }

  function goToPreviousPage() {
    setCurrentPage((page) => Math.max(page - 1, 1));
  }

  function goToNextPage() {
    setCurrentPage((page) => Math.min(page + 1, totalPages));
  }

  return (
    <div className="w-full space-y-4">
      <Card className="rounded-2xl">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Target className="h-4 w-4 text-muted-foreground" />
            Daily Application Goal
          </CardTitle>

          <span className="text-sm text-muted-foreground">
            {applicationsAppliedToday} / {DAILY_APPLICATION_GOAL}
          </span>
        </CardHeader>

        <CardContent className="space-y-3">
          <Progress value={dailyGoalProgress} />

          <p className="text-sm text-muted-foreground">
            {applicationsAppliedToday >= DAILY_APPLICATION_GOAL
              ? "Goal reached for today. Nice work."
              : `${DAILY_APPLICATION_GOAL - applicationsAppliedToday} more application${
                  DAILY_APPLICATION_GOAL - applicationsAppliedToday === 1
                    ? ""
                    : "s"
                } to hit today's goal.`}
          </p>
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle>All Applications</CardTitle>

          <Button asChild>
            <Link href="/applications/new">
              <Plus className="mr-2 h-4 w-4" />
              New Application
            </Link>
          </Button>
        </CardHeader>

        <CardContent>
          {error && (
            <div className="mb-4 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {error}
            </div>
          )}

          <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                placeholder="Search company, role, req ID, location..."
                value={searchQuery}
                onChange={(event) => handleSearchChange(event.target.value)}
                className="pl-9"
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <p className="text-sm text-muted-foreground">
                {filteredApplications.length} of {applications.length} applications
              </p>

              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Rows</span>

                <Select
                  value={String(pageSize)}
                  onValueChange={handlePageSizeChange}
                >
                  <SelectTrigger className="h-9 w-[90px]">
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="5">5</SelectItem>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="20">20</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-16 text-muted-foreground">
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Loading applications...
            </div>
          ) : filteredApplications.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed px-4 py-16 text-center">
              <h3 className="text-lg font-semibold">
                {applications.length === 0
                  ? "No applications yet"
                  : "No applications found"}
              </h3>

              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                {applications.length === 0
                  ? "Add your first job application to start tracking companies, req IDs, statuses, recruiters, and follow-ups."
                  : "Try searching by company, role title, req ID, location, work type, or status."}
              </p>

              {applications.length === 0 && (
                <Button asChild className="mt-4">
                  <Link href="/applications/new">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Application
                  </Link>
                </Button>
              )}
            </div>
          ) : (
            <>
              <div className="hidden w-full overflow-x-auto rounded-xl border xl:block">
                <Table className="min-w-[1600px]">
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[220px]">Company</TableHead>
                      <TableHead className="min-w-[420px]">Role</TableHead>
                      <TableHead className="w-[220px]">
                        Job ID / Req ID
                      </TableHead>
                      <TableHead className="w-[140px]">Status</TableHead>
                      <TableHead className="w-[180px]">Location</TableHead>
                      <TableHead className="w-[140px]">Work Type</TableHead>
                      <TableHead className="w-[150px]">Date Applied</TableHead>
                      <TableHead className="w-[150px]">Updated</TableHead>
                      <TableHead className="w-[110px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    {paginatedApplications.map((application) => (
                      <ApplicationRow
                        key={application.id}
                        application={application}
                      />
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="grid gap-3 xl:hidden">
                {paginatedApplications.map((application) => (
                  <ApplicationMobileCard
                    key={application.id}
                    application={application}
                  />
                ))}
              </div>

              <div className="mt-4 flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted-foreground">
                  Showing {startResult} to {endResult} of{" "}
                  {filteredApplications.length} applications
                </p>

                <div className="flex items-center justify-between gap-2 sm:justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={goToPreviousPage}
                    disabled={safeCurrentPage <= 1}
                  >
                    <ChevronLeft className="mr-1 h-4 w-4" />
                    Previous
                  </Button>

                  <span className="min-w-[90px] text-center text-sm text-muted-foreground">
                    Page {safeCurrentPage} of {totalPages}
                  </span>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={goToNextPage}
                    disabled={safeCurrentPage >= totalPages}
                  >
                    Next
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}