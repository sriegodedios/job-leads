"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  BriefcaseBusiness,
  Building2,
  ExternalLink,
  Loader2,
  MapPin,
  Search,
  UserRound,
} from "lucide-react";

import { useCompanies } from "@/hooks/use-companies";
import type { Application, ApplicationStatus, Company } from "@/lib/types";
import { ApplicationStatusBadge } from "@/components/application/application-status-badge";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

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

function getApplicationDate(application: Application) {
  return application.date_applied || application.created_at;
}

const MOVING_STATUSES: ApplicationStatus[] = [
  "in_progress",
  "paused",
  "offer",
];

function getMostRecentMovingApplication(company: Company) {
  const applications = company.applications ?? [];

  const movingApplications = applications.filter((application) =>
    MOVING_STATUSES.includes(application.status)
  );

  return [...movingApplications].sort((a, b) => {
    const dateA = new Date(getApplicationDate(a)).getTime();
    const dateB = new Date(getApplicationDate(b)).getTime();

    return dateB - dateA;
  })[0];
}

function CompanyCard({ company }: { company: Company }) {
  const applicationCount = company.applications?.length ?? 0;
  const referrerCount = company.referrers?.length ?? 0;
  const latestMovingApplication = getMostRecentMovingApplication(company);

  return (
    <Card className="rounded-2xl transition-shadow hover:shadow-sm">
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex min-w-0 items-center gap-2">
              <CardTitle className="truncate text-xl">
                {company.name}
              </CardTitle>

              {referrerCount > 0 && (
                <div
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border bg-muted/50 px-2 py-0.5 text-xs font-medium text-muted-foreground"
                  title={`${referrerCount} referrer${
                    referrerCount === 1 ? "" : "s"
                  }`}
                >
                  <UserRound className="h-3.5 w-3.5" />
                  {referrerCount}
                </div>
              )}
            </div>

            {company.primary_location && (
              <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                {company.primary_location}
              </p>
            )}
          </div>

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted">
            <Building2 className="h-5 w-5 text-muted-foreground" />
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border p-3">
            <p className="text-xs text-muted-foreground">Applications</p>
            <p className="mt-1 text-2xl font-bold">{applicationCount}</p>
          </div>

          <div className="rounded-xl border p-3">
            <p className="text-xs text-muted-foreground">Pipeline Status</p>

            <div className="mt-2">
              {latestMovingApplication ? (
                <ApplicationStatusBadge
                  status={latestMovingApplication.status}
                />
              ) : (
                <span className="text-sm text-muted-foreground">
                  No movement
                </span>
              )}
            </div>
          </div>
        </div>

        {latestMovingApplication ? (
          <div className="rounded-xl bg-muted/50 p-3">
            <p className="text-xs font-medium text-muted-foreground">
              Most Recent Moving Application
            </p>

            <p className="mt-1 line-clamp-2 text-sm font-semibold">
              {latestMovingApplication.role_title}
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              {latestMovingApplication.job_id || "No req ID"} ·{" "}
              {formatDate(getApplicationDate(latestMovingApplication))}
            </p>
          </div>
        ) : applicationCount > 0 ? (
          <div className="rounded-xl bg-muted/50 p-3">
            <p className="text-xs font-medium text-muted-foreground">
              No movement yet
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              Applications are submitted, but there is no recruiter activity or
              pipeline movement yet.
            </p>
          </div>
        ) : (
          <div className="rounded-xl bg-muted/50 p-3">
            <p className="text-sm text-muted-foreground">
              No applications tracked for this company yet.
            </p>
          </div>
        )}

        {company.notes && (
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {company.notes}
          </p>
        )}

        <div className="flex flex-col gap-2 sm:flex-row">
          <Button asChild className="flex-1">
            <Link href={`/companies/${company.id}`}>View Company</Link>
          </Button>

          {company.careers_url && (
            <Button asChild variant="outline" className="flex-1">
              <a href={company.careers_url} target="_blank" rel="noreferrer">
                Careers
                <ExternalLink className="ml-2 h-3.5 w-3.5" />
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export function CompanyCardGrid() {
  const { companies, isLoading, error } = useCompanies();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCompanies = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return companies;
    }

    return companies.filter((company) => {
      const latestMovingApplication = getMostRecentMovingApplication(company);

      const referrerNames = (company.referrers ?? [])
        .map((referrer) => `${referrer.first_name} ${referrer.last_name}`)
        .join(" ");

      return [
        company.name,
        company.primary_location,
        company.website,
        company.careers_url,
        company.notes,
        latestMovingApplication?.role_title,
        latestMovingApplication?.job_id,
        latestMovingApplication?.status,
        referrerNames,
      ]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query));
    });
  }, [companies, searchQuery]);

  return (
    <div className="space-y-4">
      <Card className="rounded-2xl">
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle>Companies</CardTitle>

          <p className="text-sm text-muted-foreground">
            {filteredCompanies.length} of {companies.length} companies
          </p>
        </CardHeader>

        <CardContent>
          {error && (
            <div className="mb-4 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {error}
            </div>
          )}

          <div className="relative mb-4 w-full sm:max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              placeholder="Search companies, roles, referrers..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="pl-9"
            />
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-16 text-muted-foreground">
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Loading companies...
            </div>
          ) : filteredCompanies.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed px-4 py-16 text-center">
              <BriefcaseBusiness className="mb-3 h-8 w-8 text-muted-foreground" />

              <h3 className="text-lg font-semibold">
                {companies.length === 0
                  ? "No companies yet"
                  : "No companies found"}
              </h3>

              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                {companies.length === 0
                  ? "Companies will appear here once you create them from a new application."
                  : "Try searching by company name, role title, req ID, referrer, or status."}
              </p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
              {filteredCompanies.map((company) => (
                <CompanyCard key={company.id} company={company} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}