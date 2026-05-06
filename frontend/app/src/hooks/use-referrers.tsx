"use client";

import { useEffect, useState } from "react";

import { getReferrers } from "@/lib/api/referrers";
import type { Referrer } from "@/lib/types";

export function useReferrers() {
  const [referrers, setReferrers] = useState<Referrer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadReferrers() {
    try {
      setIsLoading(true);
      setError(null);

      const data = await getReferrers();
      setReferrers(data);
    } catch (err) {
      console.error(err);
      setError("Could not load referrers.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadReferrers();
  }, []);

  function addReferrer(referrer: Referrer) {
    setReferrers((currentReferrers) => {
      const alreadyExists = currentReferrers.some(
        (item) => item.id === referrer.id
      );

      if (alreadyExists) {
        return currentReferrers;
      }

      return [...currentReferrers, referrer].sort((a, b) => {
        const nameA = `${a.first_name} ${a.last_name}`.trim();
        const nameB = `${b.first_name} ${b.last_name}`.trim();

        return nameA.localeCompare(nameB);
      });
    });
  }

  return {
    referrers,
    isLoading,
    error,
    refetch: loadReferrers,
    addReferrer,
  };
}