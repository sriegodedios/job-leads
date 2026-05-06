"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  CalendarDays,
  ExternalLink,
  Loader2,
  Mail,
  Phone,
  UserRound,
} from "lucide-react";

import { useReferrer } from "@/hooks/use-referrer";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type ReferrerDetailProps = {
  id: string;
};

function formatDate(value?: string | null) {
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

function getFullName(firstName: string, lastName: string) {
  return `${firstName} ${lastName}`.trim();
}

export function ReferrerDetail({ id }: ReferrerDetailProps) {
  const { referrer, isLoading, error } = useReferrer(id);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24 text-muted-foreground">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        Loading referrer...
      </div>
    );
  }

  if (error || !referrer) {
    return (
      <div className="space-y-4">
        <Button asChild variant="outline">
          <Link href="/referrers">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Referrers
          </Link>
        </Button>

        <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error || "Referrer not found."}
        </div>
      </div>
    );
  }

  const fullName = getFullName(referrer.first_name, referrer.last_name);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-3">
          <Button asChild variant="ghost" className="-ml-3 w-fit">
            <Link href="/referrers">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Referrers
            </Link>
          </Button>

          <div>
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-muted">
              <UserRound className="h-6 w-6 text-muted-foreground" />
            </div>

            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant={referrer.is_active ? "default" : "secondary"}>
                {referrer.is_active ? "Active" : "Inactive"}
              </Badge>

              {referrer.company_name && (
                <Badge variant="outline">{referrer.company_name}</Badge>
              )}
            </div>

            <h2 className="text-3xl font-bold tracking-tight">{fullName}</h2>

            <p className="mt-2 text-muted-foreground">
              {referrer.role_title || "No role title added"}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          {referrer.linkedin && (
            <Button asChild variant="outline">
              <a href={referrer.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          )}

          {referrer.email && (
            <Button asChild>
              <a href={`mailto:${referrer.email}`}>
                Email
                <Mail className="ml-2 h-4 w-4" />
              </a>
            </Button>
          )}
        </div>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="rounded-2xl">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Building2 className="h-4 w-4" />
              Company
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-semibold">
              {referrer.company_name || referrer.company}
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <UserRound className="h-4 w-4" />
              Role
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-semibold">
              {referrer.role_title || "—"}
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Mail className="h-4 w-4" />
              Email
            </CardTitle>
          </CardHeader>
          <CardContent>
            {referrer.email ? (
              <a
                href={`mailto:${referrer.email}`}
                className="break-all text-lg font-semibold hover:underline"
              >
                {referrer.email}
              </a>
            ) : (
              <p className="text-lg font-semibold">—</p>
            )}
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Phone className="h-4 w-4" />
              Phone
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-semibold">{referrer.phone || "—"}</p>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        <Card className="rounded-2xl xl:col-span-2">
          <CardHeader>
            <CardTitle>Notes</CardTitle>
          </CardHeader>

          <CardContent>
            {referrer.notes ? (
              <p className="whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
                {referrer.notes}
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
            <CardTitle>Referrer Metadata</CardTitle>
          </CardHeader>

          <CardContent className="space-y-3 text-sm">
            <div>
              <p className="text-muted-foreground">Referrer ID</p>
              <p className="break-all font-medium">{referrer.id}</p>
            </div>

            <div>
              <p className="text-muted-foreground">Company ID</p>
              <p className="break-all font-medium">{referrer.company}</p>
            </div>

            <div>
              <p className="text-muted-foreground">Created</p>
              <p className="font-medium">{formatDate(referrer.created_at)}</p>
            </div>

            <div>
              <p className="text-muted-foreground">Updated</p>
              <p className="font-medium">{formatDate(referrer.updated_at)}</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Referral Activity</CardTitle>
        </CardHeader>

        <CardContent>
          <p className="text-sm text-muted-foreground">
            Referral requests tied to applications will appear here once we add
            the referral request workflow.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}