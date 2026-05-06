"use client";

import { useEffect, useState } from "react";

import { getReferrer } from "@/lib/api/referrers";
import type { Referrer } from "@/lib/types";

export function useReferrer(id: string) {
  const [referrer, setReferrer] = useState<Referrer | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadReferrer() {
    if (!id) return;

    try {
      setIsLoading(true);
      setError(null);

      const data = await getReferrer(id);
      setReferrer(data);
    } catch (err) {
      console.error(err);
      setError("Could not load referrer.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadReferrer();
  }, [id]);

  return {
    referrer,
    isLoading,
    error,
    refetch: loadReferrer,
  };
}