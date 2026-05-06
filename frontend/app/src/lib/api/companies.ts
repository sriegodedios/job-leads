import { api } from "@/lib/api";
import type { Company, CreateCompanyPayload } from "@/lib/types";

export async function getCompanies(): Promise<Company[]> {
  const response = await api.get<Company[]>("/companies/");
  return response.data;
}

export async function getCompany(id: string): Promise<Company> {
  const response = await api.get<Company>(`/companies/${id}/`);
  return response.data;
}

export async function createCompany(
  payload: CreateCompanyPayload
): Promise<Company> {
  const response = await api.post<Company>("/companies/", payload);
  return response.data;
}