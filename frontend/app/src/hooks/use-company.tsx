"use client";

import { useEffect, useState } from "react";

import { getCompany } from "@/lib/api/companies";
import type { Company } from "@/lib/types";

export function useCompany(id: string) {
  const [company, setCompany] = useState<Company | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadCompany() {
    if (!id) return;

    try {
      setIsLoading(true);
      setError(null);

      const data = await getCompany(id);
      setCompany(data);
    } catch (err) {
      console.error(err);
      setError("Could not load company.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadCompany();
  }, [id]);

  return {
    company,
    isLoading,
    error,
    refetch: loadCompany,
  };
}