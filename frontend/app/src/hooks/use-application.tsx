"use client";

import { useEffect, useState } from "react";

import {
  getApplication,
  patchApplication,
} from "@/lib/api/applications";
import type { Application, CreateApplicationPayload } from "@/lib/types";

export function useApplication(id: string) {
  const [application, setApplication] = useState<Application | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadApplication() {
    if (!id) return;

    try {
      setIsLoading(true);
      setError(null);

      const data = await getApplication(id);
      setApplication(data);
    } catch (err) {
      console.error(err);
      setError("Could not load application.");
    } finally {
      setIsLoading(false);
    }
  }

  async function updateApplication(payload: Partial<CreateApplicationPayload>) {
    if (!id) return null;

    try {
      setIsSaving(true);
      setError(null);

      const updatedApplication = await patchApplication(id, payload);
      setApplication(updatedApplication);

      return updatedApplication;
    } catch (err) {
      console.error(err);
      setError("Could not update application.");
      return null;
    } finally {
      setIsSaving(false);
    }
  }

  useEffect(() => {
    loadApplication();
  }, [id]);

  return {
    application,
    isLoading,
    isSaving,
    error,
    refetch: loadApplication,
    updateApplication,
  };
}