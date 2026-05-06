"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Save } from "lucide-react";

import type {
  ApplicationStatus,
  CreateApplicationPayload,
} from "@/lib/types";
import { APPLICATION_STATUSES } from "@/lib/constants";
import { createApplication } from "@/lib/api/applications";
import { useCompanies } from "@/hooks/use-companies";
import { useReferrers } from "@/hooks/use-referrers";

import { CompanyCreateDialog } from "@/components/companies/create-company-dialog";
import { CompanyCombobox } from "@/components/companies/company-combobox";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function getTodayDateInputValue() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function NewApplicationForm() {
  const router = useRouter();

  const {
    companies,
    isLoading: companiesLoading,
    error: companiesError,
    addCompany,
  } = useCompanies();

  const {
    referrers,
    isLoading: referrersLoading,
    error: referrersError,
  } = useReferrers();

  const [companyDialogOpen, setCompanyDialogOpen] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [company, setCompany] = useState("");
  const [roleTitle, setRoleTitle] = useState("");
  const [jobUrl, setJobUrl] = useState("");
  const [jobId, setJobId] = useState("");
  const [dateApplied, setDateApplied] = useState(getTodayDateInputValue);
  const [status, setStatus] = useState<ApplicationStatus>("submitted");
  const [referral, setReferral] = useState("");

  const selectedCompany = useMemo(
    () => companies.find((item) => item.id === company),
    [companies, company]
  );

  const companyReferrers = useMemo(() => {
    if (!company) {
      return [];
    }

    return referrers.filter((referrer) => referrer.company === company);
  }, [referrers, company]);

  function formatDateAppliedForApi(value: string) {
    if (!value) {
      return undefined;
    }

    return new Date(`${value}T12:00:00`).toISOString();
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    if (!roleTitle.trim()) {
      setFormError("Job title is required.");
      return;
    }

    if (!company) {
      setFormError("Please select a company.");
      return;
    }

    const payload: CreateApplicationPayload = {
      company,
      status,
      role_title: roleTitle.trim(),
      job_id: jobId.trim() || undefined,
      job_url: jobUrl.trim() || undefined,
      date_applied: formatDateAppliedForApi(dateApplied),
      referral: referral || undefined,
    };

    try {
      setSubmitting(true);

      await createApplication(payload);

      router.push("/applications");
      router.refresh();
    } catch (error: any) {
      console.error(error);

      const apiError = error?.response?.data;

      if (apiError && typeof apiError === "object") {
        setFormError(JSON.stringify(apiError));
      } else {
        setFormError("Could not create application.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle>Application Details</CardTitle>
        <CardDescription>
          Add the job title, company, posting URL, req ID, status, date applied,
          and optional referrer for this lead.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-8">
          {(formError || companiesError || referrersError) && (
            <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {formError || companiesError || referrersError}
            </div>
          )}

          <div className="grid gap-5 lg:grid-cols-2">
            <div className="space-y-2 lg:col-span-2">
              <Label htmlFor="roleTitle">Job Title</Label>
              <Input
                id="roleTitle"
                placeholder="Software Engineer III, Technical Infrastructure"
                value={roleTitle}
                onChange={(event) => setRoleTitle(event.target.value)}
                autoFocus
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <Label htmlFor="company">Company</Label>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setCompanyDialogOpen(true)}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Company
                </Button>
              </div>

              <CompanyCombobox
                companies={companies}
                value={company}
                onValueChange={(value) => {
                  setCompany(value);
                  setReferral("");
                }}
                disabled={companiesLoading}
                onAddCompany={() => setCompanyDialogOpen(true)}
              />

              {selectedCompany && (
                <p className="text-xs text-muted-foreground">
                  Selected: {selectedCompany.name}
                </p>
              )}

              <CompanyCreateDialog
                open={companyDialogOpen}
                onOpenChange={setCompanyDialogOpen}
                onCompanyCreated={(createdCompany) => {
                  addCompany(createdCompany);
                  setCompany(createdCompany.id);
                  setReferral("");
                  setCompanyDialogOpen(false);
                }}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dateApplied">Date Applied</Label>
              <Input
                id="dateApplied"
                type="date"
                value={dateApplied}
                onChange={(event) => setDateApplied(event.target.value)}
              />
            </div>

            <div className="space-y-2 lg:col-span-2">
              <Label htmlFor="jobUrl">Job URL</Label>
              <Input
                id="jobUrl"
                placeholder="https://www.google.com/about/careers/applications/jobs/results/..."
                value={jobUrl}
                onChange={(event) => setJobUrl(event.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="jobId">Job ID / Req ID</Label>
              <Input
                id="jobId"
                placeholder="99326551270531782"
                value={jobId}
                onChange={(event) => setJobId(event.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={status}
                onValueChange={(value) =>
                  setStatus(value as ApplicationStatus)
                }
              >
                <SelectTrigger id="status" className="w-full">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>

                <SelectContent>
                  {APPLICATION_STATUSES.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2 lg:col-span-2">
              <Label htmlFor="referral">Referral / Referrer</Label>

              <Select
                value={referral}
                onValueChange={setReferral}
                disabled={!company || referrersLoading}
              >
                <SelectTrigger id="referral" className="w-full">
                  <SelectValue
                    placeholder={
                      !company
                        ? "Select a company first"
                        : referrersLoading
                          ? "Loading referrers..."
                          : companyReferrers.length === 0
                            ? "No referrers for this company"
                            : "Select referrer"
                    }
                  />
                </SelectTrigger>

                <SelectContent>
                  {companyReferrers.map((referrer) => {
                    const fullName = `${referrer.first_name} ${referrer.last_name}`.trim();

                    return (
                      <SelectItem key={referrer.id} value={referrer.id}>
                        {fullName}
                        {referrer.role_title ? ` — ${referrer.role_title}` : ""}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>

              <p className="text-xs text-muted-foreground">
                Optional. This creates a referral link between the application
                and the selected referrer.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 border-t pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/applications")}
            >
              Cancel
            </Button>

            <Button type="submit" disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Application
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}