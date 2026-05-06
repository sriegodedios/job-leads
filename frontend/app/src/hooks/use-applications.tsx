"use client";

import { useEffect, useState } from "react";

import { getApplications } from "@/lib/api/applications";
import type { Application } from "@/lib/types";

export function useApplications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadApplications() {
    try {
      setIsLoading(true);
      setError(null);

      const data = await getApplications();
      setApplications(data);
    } catch (err) {
      console.error(err);
      setError("Could not load applications.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadApplications();
  }, []);

  return {
    applications,
    isLoading,
    error,
    refetch: loadApplications,
  };
}