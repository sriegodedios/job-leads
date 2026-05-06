export type ApplicationStatus =
  | "saved"
  | "submitted"
  | "in_progress"
  | "paused"
  | "offer"
  | "closed"
  | "withdrawn"
  | "archived";

export type WorkType = "remote" | "hybrid" | "onsite";

export type Referral = {
  id: string;
  application: string;
  application_role_title?: string | null;
  referrer: string;
  referrer_name?: string | null;
  created_at: string;
};

export type Application = {
  id: string;
  company: string;
  company_name?: string | null;
  status: ApplicationStatus;
  role_title: string;
  job_id?: string;
  job_url?: string;
  location?: string;
  primary_location?: string;
  work_type?: WorkType;
  date_applied?: string;
  referral?: Referral;
  notes?: string;
  created_at: string;
  updated_at: string;
};

export type Referrer = {
  id: string;
  first_name: string;
  last_name: string;
  company: string;
  company_name?: string | null;
  is_active: boolean;
  role_title: string;
  linkedin?: string;
  email?: string | null;
  phone?: string | null;
  notes?: string;
  created_at: string;
  updated_at: string;
};

export type Company = {
  id: string;
  name: string;
  website: string;
  careers_url: string;
  primary_location: string;
  notes: string;
  applications?: Application[];
  referrers?: Referrer[];
  created_at: string;
  updated_at: string;
};

export type CreateCompanyPayload = {
  name: string;
  website?: string;
  careers_url?: string;
  primary_location?: string;
  notes?: string;
};

export type CreateApplicationPayload = {
  company: string;
  role_title: string;
  job_id?: string;
  job_url?: string;
  location?: string;
  work_type?: WorkType;
  date_applied?: string;
  status: ApplicationStatus;
  notes?: string;
  referral?: string;
};

export type PatchApplicationPayload = Partial<CreateApplicationPayload>;




export type CreateReferrerPayload = {
  first_name: string;
  last_name: string;
  company: string;
  is_active?: boolean;
  role_title?: string;
  linkedin?: string;
  email?: string;
  phone?: string;
  notes?: string;
};
