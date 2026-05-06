"use client";

import { useState } from "react";
import { Loader2, Save } from "lucide-react";

import { createCompany } from "@/lib/api/companies";
import type { Company, CreateCompanyPayload } from "@/lib/types";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type CompanyCreateDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCompanyCreated: (company: Company) => void;
};

export function CompanyCreateDialog({
  open,
  onOpenChange,
  onCompanyCreated,
}: CompanyCreateDialogProps) {
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [website, setWebsite] = useState("");
  const [careersUrl, setCareersUrl] = useState("");
  const [primaryLocation, setPrimaryLocation] = useState("");
  const [notes, setNotes] = useState("");

  function resetForm() {
    setName("");
    setWebsite("");
    setCareersUrl("");
    setPrimaryLocation("");
    setNotes("");
    setFormError(null);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    if (!name.trim()) {
      setFormError("Company name is required.");
      return;
    }

    const payload: CreateCompanyPayload = {
      name: name.trim(),
      website: website.trim() || undefined,
      careers_url: careersUrl.trim() || undefined,
      primary_location: primaryLocation.trim() || undefined,
      notes: notes.trim() || undefined,
    };

    try {
      setSubmitting(true);

      const createdCompany = await createCompany(payload);

      onCompanyCreated(createdCompany);
      resetForm();
      onOpenChange(false);
    } catch (error: any) {
      console.error(error);

      const apiError = error?.response?.data;

      if (apiError && typeof apiError === "object") {
        setFormError(JSON.stringify(apiError));
      } else {
        setFormError("Could not create company.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        onOpenChange(nextOpen);

        if (!nextOpen) {
          setFormError(null);
        }
      }}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add Company</DialogTitle>
          <DialogDescription>
            Create a company record so you can attach applications, recruiters,
            referrals, and timeline events to it.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {formError && (
            <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {formError}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="companyName">Company Name</Label>
            <Input
              id="companyName"
              placeholder="Netflix"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="companyWebsite">Website</Label>
            <Input
              id="companyWebsite"
              placeholder="https://www.netflix.com"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="companyCareersUrl">Careers URL</Label>
            <Input
              id="companyCareersUrl"
              placeholder="https://jobs.netflix.com"
              value={careersUrl}
              onChange={(event) => setCareersUrl(event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="companyPrimaryLocation">Primary Location</Label>
            <Input
              id="companyPrimaryLocation"
              placeholder="Los Gatos, CA"
              value={primaryLocation}
              onChange={(event) => setPrimaryLocation(event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="companyNotes">Notes</Label>
            <Textarea
              id="companyNotes"
              placeholder="Streaming/media company. Target backend/platform roles."
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              rows={4}
            />
          </div>

          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                resetForm();
                onOpenChange(false);
              }}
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
                  Save Company
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}