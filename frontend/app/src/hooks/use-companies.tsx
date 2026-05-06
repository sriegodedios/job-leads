"use client";

import { useEffect, useState } from "react";

import { getCompanies } from "@/lib/api/companies";
import type { Company } from "@/lib/types";

export function useCompanies() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadCompanies() {
    try {
      setIsLoading(true);
      setError(null);

      const data = await getCompanies();
      setCompanies(data);
    } catch (err) {
      console.error(err);
      setError("Could not load companies.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadCompanies();
  }, []);

  function addCompany(company: Company) {
    setCompanies((currentCompanies) => {
      const alreadyExists = currentCompanies.some(
        (item) => item.id === company.id
      );

      if (alreadyExists) {
        return currentCompanies;
      }

      return [...currentCompanies, company].sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    });
  }

  return {
    companies,
    isLoading,
    error,
    addCompany,
    refetch: loadCompanies,
  };
}