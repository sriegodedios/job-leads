"use client";

import { useEffect, useState } from "react";

import { getApplication } from "@/lib/api/applications";
import type { Application } from "@/lib/types";

export function useApplication(id: string) {
  const [application, setApplication] = useState<Application | null>(null);
  const [isLoading, setIsLoading] = useState(true);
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

  useEffect(() => {
    loadApplication();
  }, [id]);

  return {
    application,
    isLoading,
    error,
    refetch: loadApplication,
  };
}