import { api } from "@/lib/api";

import type {
  Application,
  CreateApplicationPayload,
  PatchApplicationPayload,
} from "@/lib/types";

export async function getApplications(): Promise<Application[]> {
  const response = await api.get<Application[]>("/applications/");
  return response.data;
}

export async function getApplication(id: string): Promise<Application> {
  const response = await api.get<Application>(`/applications/${id}/`);
  return response.data;
}

export async function createApplication(
  payload: CreateApplicationPayload
): Promise<Application> {
  const response = await api.post<Application>("/applications/", payload);
  return response.data;
}

export async function patchApplication(
  id: string,
  payload: PatchApplicationPayload
): Promise<Application> {
  const response = await api.patch<Application>(`/applications/${id}/`, payload);
  return response.data;
}
