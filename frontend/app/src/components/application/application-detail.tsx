"use client";

import Link from "next/link";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ExternalLink,
  Loader2,
  MapPin,
  UserRoundCheck,
} from "lucide-react";

import { useApplication } from "@/hooks/use-application";
import type { Application } from "@/lib/types";
import { ApplicationStatusBadge } from "@/components/application/application-status-badge";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type ApplicationDetailProps = {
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

function formatWorkType(value?: string) {
  if (!value) return "—";

  const labels: Record<string, string> = {
    remote: "Remote",
    hybrid: "Hybrid",
    onsite: "Onsite",
  };

  return labels[value] ?? value;
}

function hasReferral(application: Application) {
  return Boolean(
    application.referral &&
      "id" in application.referral &&
      application.referral.id
  );
}

function getReferralName(application: Application) {
  if (!hasReferral(application)) {
    return null;
  }

  const referral = application.referral;

  if (!referral || !("id" in referral)) {
    return null;
  }

  return referral.referrer_name || referral.referrer || "Referral attached";
}

function getReferralId(application: Application) {
  if (!hasReferral(application)) {
    return null;
  }

  const referral = application.referral;

  if (!referral || !("id" in referral)) {
    return null;
  }

  return referral.id ?? null;
}

export function ApplicationDetail({ id }: ApplicationDetailProps) {
  const { application, isLoading, error } = useApplication(id);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24 text-muted-foreground">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        Loading application...
      </div>
    );
  }

  if (error || !application) {
    return (
      <div className="space-y-4">
        <Button asChild variant="outline">
          <Link href="/applications">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Applications
          </Link>
        </Button>

        <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error || "Application not found."}
        </div>
      </div>
    );
  }

  const companyName = application.company_name ?? application.company;
  const referralName = getReferralName(application);
  const referralId = getReferralId(application);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-3">
          <Button asChild variant="ghost" className="-ml-3 w-fit">
            <Link href="/applications">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Applications
            </Link>
          </Button>

          <div>
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <ApplicationStatusBadge status={application.status} />

              {hasReferral(application) && (
                <Badge variant="outline" className="gap-1">
                  <UserRoundCheck className="h-3.5 w-3.5" />
                  Referred
                </Badge>
              )}

              {application.job_id && (
                <span className="text-sm text-muted-foreground">
                  Req ID: {application.job_id}
                </span>
              )}
            </div>

            <h2 className="text-3xl font-bold tracking-tight">
              {application.role_title}
            </h2>

            <p className="mt-2 flex items-center gap-2 text-muted-foreground">
              <Building2 className="h-4 w-4" />
              {companyName}
            </p>
          </div>
        </div>

        {application.job_url && (
          <Button asChild>
            <a href={application.job_url} target="_blank" rel="noreferrer">
              View Job Posting
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        )}
      </div>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card className="rounded-2xl">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <BriefcaseBusiness className="h-4 w-4" />
              Status
            </CardTitle>
          </CardHeader>

          <CardContent>
            <ApplicationStatusBadge status={application.status} />
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <MapPin className="h-4 w-4" />
              Location
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-lg font-semibold">
              {application.location || application.primary_location || "—"}
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              {formatWorkType(application.work_type)}
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <CalendarDays className="h-4 w-4" />
              Date Applied
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-lg font-semibold">
              {formatDate(application.date_applied)}
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <CalendarDays className="h-4 w-4" />
              Last Updated
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-lg font-semibold">
              {formatDate(application.updated_at)}
            </p>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="rounded-2xl lg:col-span-2">
          <CardHeader>
            <CardTitle>Notes</CardTitle>
          </CardHeader>

          <CardContent>
            {application.notes ? (
              <p className="whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
                {application.notes}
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
            <CardTitle className="flex items-center gap-2">
              <UserRoundCheck className="h-4 w-4" />
              Referral
            </CardTitle>
          </CardHeader>

          <CardContent>
            {referralName ? (
              <div className="space-y-1">
                <p className="text-lg font-semibold">{referralName}</p>
                <p className="text-sm text-muted-foreground">
                  Referral attached to this application.
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                <p className="text-lg font-semibold">No referral attached</p>
                <p className="text-sm text-muted-foreground">
                  You can add a referrer to this application later.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="rounded-2xl lg:col-span-2">
          <CardHeader>
            <CardTitle>Timeline</CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-sm text-muted-foreground">
              Timeline events will appear here once we add application history,
              recruiter outreach, assessments, interviews, and follow-ups.
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Application Metadata</CardTitle>
          </CardHeader>

          <CardContent className="space-y-3 text-sm">
            <div>
              <p className="text-muted-foreground">Application ID</p>
              <p className="break-all font-medium">{application.id}</p>
            </div>

            <div>
              <p className="text-muted-foreground">Company ID</p>
              <p className="break-all font-medium">{application.company}</p>
            </div>

            {referralId && (
              <div>
                <p className="text-muted-foreground">Referral ID</p>
                <p className="break-all font-medium">{referralId}</p>
              </div>
            )}

            <div>
              <p className="text-muted-foreground">Created</p>
              <p className="font-medium">{formatDate(application.created_at)}</p>
            </div>

            <div>
              <p className="text-muted-foreground">Updated</p>
              <p className="font-medium">{formatDate(application.updated_at)}</p>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}