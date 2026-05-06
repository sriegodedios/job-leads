"use client";

import { useEffect, useMemo, useState } from "react";

import { getApplications } from "@/lib/api/applications";
import { getCompanies } from "@/lib/api/companies";
import type { Application, Company } from "@/lib/types";

export function useDashboardStats() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadDashboardStats() {
    try {
      setIsLoading(true);
      setError(null);

      const [applicationsData, companiesData] = await Promise.all([
        getApplications(),
        getCompanies(),
      ]);

      setApplications(applicationsData);
      setCompanies(companiesData);
    } catch (err) {
      console.error(err);
      setError("Could not load dashboard stats.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadDashboardStats();
  }, []);

  const stats = useMemo(() => {
    return {
      totalApplications: applications.length,
      totalCompanies: companies.length,
      submitted: applications.filter((app) => app.status === "submitted").length,
      inProgress: applications.filter((app) => app.status === "in_progress").length,
      paused: applications.filter((app) => app.status === "paused").length,
      offers: applications.filter((app) => app.status === "offer").length,
      closed: applications.filter((app) => app.status === "closed").length,
    };
  }, [applications, companies]);

  return {
    stats,
    applications,
    companies,
    isLoading,
    error,
    refetch: loadDashboardStats,
  };
}