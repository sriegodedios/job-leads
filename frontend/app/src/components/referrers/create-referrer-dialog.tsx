"use client";

import { useState } from "react";
import { Loader2, Save } from "lucide-react";

import { createReferrer } from "@/lib/api/referrers";
import type { CreateReferrerPayload, Referrer } from "@/lib/types";
import { useCompanies } from "@/hooks/use-companies";
import { CompanyCombobox } from "@/components/companies/company-combobox";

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

type CreateReferrerDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onReferrerCreated: (referrer: Referrer) => void;
};

export function CreateReferrerDialog({
  open,
  onOpenChange,
  onReferrerCreated,
}: CreateReferrerDialogProps) {
  const {
    companies,
    isLoading: companiesLoading,
    error: companiesError,
  } = useCompanies();

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [company, setCompany] = useState("");
  const [roleTitle, setRoleTitle] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  function resetForm() {
    setFirstName("");
    setLastName("");
    setCompany("");
    setRoleTitle("");
    setLinkedin("");
    setEmail("");
    setPhone("");
    setNotes("");
    setFormError(null);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    if (!firstName.trim()) {
      setFormError("First name is required.");
      return;
    }

    if (!lastName.trim()) {
      setFormError("Last name is required.");
      return;
    }

    if (!company) {
      setFormError("Company is required.");
      return;
    }

    const payload: CreateReferrerPayload = {
      first_name: firstName.trim(),
      last_name: lastName.trim(),
      company,
      is_active: true,
      role_title: roleTitle.trim() || undefined,
      linkedin: linkedin.trim() || undefined,
      email: email.trim() || undefined,
      phone: phone.trim() || undefined,
      notes: notes.trim() || undefined,
    };

    try {
      setSubmitting(true);

      const createdReferrer = await createReferrer(payload);

      onReferrerCreated(createdReferrer);
      resetForm();
      onOpenChange(false);
    } catch (error: any) {
      console.error(error);

      const apiError = error?.response?.data;

      if (apiError && typeof apiError === "object") {
        setFormError(JSON.stringify(apiError));
      } else {
        setFormError("Could not create referrer.");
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
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add Referrer</DialogTitle>
          <DialogDescription>
            Add a person who may be able to refer you to roles at a company.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          {(formError || companiesError) && (
            <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {formError || companiesError}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                placeholder="Josh"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                placeholder="Hickernell"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
              />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label>Company</Label>
              <CompanyCombobox
                companies={companies}
                value={company}
                onValueChange={setCompany}
                disabled={companiesLoading}
              />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="roleTitle">Role Title</Label>
              <Input
                id="roleTitle"
                placeholder="Software Engineer L5"
                value={roleTitle}
                onChange={(event) => setRoleTitle(event.target.value)}
              />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="linkedin">LinkedIn</Label>
              <Input
                id="linkedin"
                placeholder="https://www.linkedin.com/in/..."
                value={linkedin}
                onChange={(event) => setLinkedin(event.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                placeholder="Optional"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                placeholder="How you know them, referral limits, prior conversations..."
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                rows={4}
              />
            </div>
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
                  Save Referrer
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}