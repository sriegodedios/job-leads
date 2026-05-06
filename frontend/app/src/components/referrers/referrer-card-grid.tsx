"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  BriefcaseBusiness,
  Building2,
  ExternalLink,
  Loader2,
  Mail,
  Phone,
  Plus,
  Search,
  UserRound,
} from "lucide-react";

import { useReferrers } from "@/hooks/use-referrers";
import { CreateReferrerDialog } from "@/components/referrers/create-referrer-dialog";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

function getFullName(firstName: string, lastName: string) {
  return `${firstName} ${lastName}`.trim();
}

export function ReferrerCardGrid() {
  const { referrers, isLoading, error, addReferrer } = useReferrers();
  const [searchQuery, setSearchQuery] = useState("");
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

  const filteredReferrers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return referrers;
    }

    return referrers.filter((referrer) => {
      return [
        referrer.first_name,
        referrer.last_name,
        referrer.company_name,
        referrer.role_title,
        referrer.email,
        referrer.linkedin,
        referrer.notes,
      ]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query));
    });
  }, [referrers, searchQuery]);

  return (
    <>
      <Card className="rounded-2xl">
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>Referrers</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">
              {filteredReferrers.length} of {referrers.length} referrers
            </p>
          </div>

          <Button onClick={() => setCreateDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Referrer
          </Button>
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
              placeholder="Search referrers, companies, roles..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="pl-9"
            />
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-16 text-muted-foreground">
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Loading referrers...
            </div>
          ) : filteredReferrers.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed px-4 py-16 text-center">
              <UserRound className="mb-3 h-8 w-8 text-muted-foreground" />

              <h3 className="text-lg font-semibold">
                {referrers.length === 0
                  ? "No referrers yet"
                  : "No referrers found"}
              </h3>

              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                {referrers.length === 0
                  ? "Add people who may be able to refer you to roles."
                  : "Try searching by name, company, role, email, or notes."}
              </p>

              {referrers.length === 0 && (
                <Button
                  className="mt-4"
                  onClick={() => setCreateDialogOpen(true)}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Referrer
                </Button>
              )}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
              {filteredReferrers.map((referrer) => {
                const fullName = getFullName(
                  referrer.first_name,
                  referrer.last_name
                );

                return (
                  <Card
                    key={referrer.id}
                    className="rounded-2xl transition-shadow hover:shadow-sm"
                  >
                    <CardHeader className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <CardTitle className="truncate text-xl">
                            {fullName}
                          </CardTitle>

                          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                            {referrer.role_title || "No role title"}
                          </p>
                        </div>

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted">
                          <UserRound className="h-5 w-5 text-muted-foreground" />
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <Badge
                          variant={referrer.is_active ? "default" : "secondary"}
                        >
                          {referrer.is_active ? "Active" : "Inactive"}
                        </Badge>

                        {referrer.company_name && (
                          <Badge variant="outline">
                            {referrer.company_name}
                          </Badge>
                        )}
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Building2 className="h-4 w-4" />
                          <span>
                            {referrer.company_name || referrer.company}
                          </span>
                        </div>

                        {referrer.email && (
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Mail className="h-4 w-4" />
                            <span className="truncate">{referrer.email}</span>
                          </div>
                        )}

                        {referrer.phone && (
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Phone className="h-4 w-4" />
                            <span>{referrer.phone}</span>
                          </div>
                        )}

                        {referrer.notes && (
                          <p className="line-clamp-2 text-muted-foreground">
                            {referrer.notes}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-col gap-2 sm:flex-row">
                        <Button asChild className="flex-1">
                          <Link href={`/referrers/${referrer.id}`}>View</Link>
                        </Button>

                        {referrer.linkedin && (
                          <Button
                            asChild
                            variant="outline"
                            className="flex-1"
                          >
                            <a
                              href={referrer.linkedin}
                              target="_blank"
                              rel="noreferrer"
                            >
                              LinkedIn
                              <ExternalLink className="ml-2 h-3.5 w-3.5" />
                            </a>
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <CreateReferrerDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
        onReferrerCreated={(createdReferrer) => {
          addReferrer(createdReferrer);
          setCreateDialogOpen(false);
        }}
      />
    </>
  );
}