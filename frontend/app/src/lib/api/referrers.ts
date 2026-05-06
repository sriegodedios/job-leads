import { api } from "@/lib/api";

import type { CreateReferrerPayload, Referrer } from "@/lib/types";

export async function getReferrers(): Promise<Referrer[]> {
  const response = await api.get<Referrer[]>("/referrers/");
  return response.data;
}

export async function getReferrer(id: string): Promise<Referrer> {
  const response = await api.get<Referrer>(`/referrers/${id}/`);
  return response.data;
}

export async function createReferrer(
  payload: CreateReferrerPayload
): Promise<Referrer> {
  const response = await api.post<Referrer>("/referrers/", payload);
  return response.data;
}