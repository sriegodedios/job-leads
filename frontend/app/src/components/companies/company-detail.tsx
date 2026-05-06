"use client";

import Link from "next/link";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
  UserRound,
} from "lucide-react";

import { useCompany } from "@/hooks/use-company";
import type { Application, Referrer } from "@/lib/types";
import { ApplicationStatusBadge } from "@/components/application/application-status-badge";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type CompanyDetailProps = {
  id: string;
};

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

function getFullName(referrer: Referrer) {
  return `${referrer.first_name} ${referrer.last_name}`.trim();
}

function ApplicationRowCard({ application }: { application: Application }) {
  return (
    <div className="rounded-xl border p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="mb-2">
            <ApplicationStatusBadge status={application.status} />
          </div>

          <h3 className="font-semibold">{application.role_title}</h3>

          <p className="mt-1 text-sm text-muted-foreground">
            {application.job_id || "No req ID"} ·{" "}
            {formatDate(application.date_applied || application.created_at)}
          </p>
        </div>

        <div className="flex gap-2">
          <Button asChild variant="outline" size="sm">
            <Link href={`/applications/${application.id}`}>View</Link>
          </Button>

          {application.job_url && (
            <Button asChild variant="ghost" size="sm">
              <a href={application.job_url} target="_blank" rel="noreferrer">
                Posting
                <ExternalLink className="ml-2 h-3.5 w-3.5" />
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function ReferrerRowCard({ referrer }: { referrer: Referrer }) {
  return (
    <div className="rounded-xl border p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap gap-2">
            <Badge variant={referrer.is_active ? "default" : "secondary"}>
              {referrer.is_active ? "Active" : "Inactive"}
            </Badge>

            {referrer.role_title && (
              <Badge variant="outline">{referrer.role_title}</Badge>
            )}
          </div>

          <h3 className="font-semibold">{getFullName(referrer)}</h3>

          <div className="mt-2 space-y-1 text-sm text-muted-foreground">
            {referrer.email && (
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5" />
                <span className="break-all">{referrer.email}</span>
              </p>
            )}

            {referrer.phone && (
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5" />
                {referrer.phone}
              </p>
            )}

            {referrer.notes && (
              <p className="line-clamp-2">{referrer.notes}</p>
            )}
          </div>
        </div>

        <div className="flex gap-2">
          <Button asChild variant="outline" size="sm">
            <Link href={`/referrals/${referrer.id}`}>View</Link>
          </Button>

          {referrer.linkedin && (
            <Button asChild variant="ghost" size="sm">
              <a href={referrer.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
                <ExternalLink className="ml-2 h-3.5 w-3.5" />
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export function CompanyDetail({ id }: CompanyDetailProps) {
  const { company, isLoading, error } = useCompany(id);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24 text-muted-foreground">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        Loading company...
      </div>
    );
  }

  if (error || !company) {
    return (
      <div className="space-y-4">
        <Button asChild variant="outline">
          <Link href="/companies">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Companies
          </Link>
        </Button>

        <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error || "Company not found."}
        </div>
      </div>
    );
  }

  const applications = company.applications ?? [];
  const referrers = company.referrers ?? [];

  const activeApplications = applications.filter((application) =>
    ["submitted", "in_progress", "paused", "offer"].includes(application.status)
  );

  const closedApplications = applications.filter(
    (application) => application.status === "closed"
  );

  const activeReferrers = referrers.filter((referrer) => referrer.is_active);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-3">
          <Button asChild variant="ghost" className="-ml-3 w-fit">
            <Link href="/companies">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Companies
            </Link>
          </Button>

          <div>
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-muted">
              <Building2 className="h-6 w-6 text-muted-foreground" />
            </div>

            <h2 className="text-3xl font-bold tracking-tight">
              {company.name}
            </h2>

            {company.primary_location && (
              <p className="mt-2 flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                {company.primary_location}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          {company.website && (
            <Button asChild variant="outline">
              <a href={company.website} target="_blank" rel="noreferrer">
                Website
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          )}

          {company.careers_url && (
            <Button asChild>
              <a href={company.careers_url} target="_blank" rel="noreferrer">
                Careers Page
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          )}
        </div>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <Card className="rounded-2xl">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <BriefcaseBusiness className="h-4 w-4" />
              Applications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{applications.length}</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <BriefcaseBusiness className="h-4 w-4" />
              Active Apps
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{activeApplications.length}</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <BriefcaseBusiness className="h-4 w-4" />
              Closed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{closedApplications.length}</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <UserRound className="h-4 w-4" />
              Referrers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{activeReferrers.length}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {referrers.length} total
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <CalendarDays className="h-4 w-4" />
              Updated
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-semibold">
              {formatDate(company.updated_at)}
            </p>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        <Card className="rounded-2xl xl:col-span-2">
          <CardHeader>
            <CardTitle>Applications at {company.name}</CardTitle>
          </CardHeader>

          <CardContent>
            {applications.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No applications tracked for this company yet.
              </p>
            ) : (
              <div className="space-y-3">
                {applications.map((application) => (
                  <ApplicationRowCard
                    key={application.id}
                    application={application}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Referrers</CardTitle>
          </CardHeader>

          <CardContent>
            {referrers.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No referrers tracked for this company yet.
              </p>
            ) : (
              <div className="space-y-3">
                {referrers.map((referrer) => (
                  <ReferrerRowCard key={referrer.id} referrer={referrer} />
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        <Card className="rounded-2xl xl:col-span-2">
          <CardHeader>
            <CardTitle>Company Notes</CardTitle>
          </CardHeader>

          <CardContent>
            {company.notes ? (
              <p className="whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
                {company.notes}
              </p>
            ) : (
              <p className="text-sm text-muted-foreground">
                No notes added yet.
              </p>
            )}
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Company Metadata</CardTitle>
          </CardHeader>

          <CardContent className="space-y-3 text-sm">
            <div>
              <p className="text-muted-foreground">Company ID</p>
              <p className="break-all font-medium">{company.id}</p>
            </div>

            <div>
              <p className="text-muted-foreground">Created</p>
              <p className="font-medium">{formatDate(company.created_at)}</p>
            </div>

            <div>
              <p className="text-muted-foreground">Updated</p>
              <p className="font-medium">{formatDate(company.updated_at)}</p>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}