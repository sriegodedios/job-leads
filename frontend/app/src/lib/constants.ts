import type { ApplicationStatus, WorkType } from "@/lib/types";

export const APPLICATION_STATUSES: { label: string; value: ApplicationStatus }[] = [

  { label: "Saved", value: "saved" },

  { label: "Submitted", value: "submitted" },

  { label: "In Progress", value: "in_progress" },

  { label: "Paused", value: "paused" },

  { label: "Offer", value: "offer" },

  { label: "Closed", value: "closed" },

  { label: "Withdrawn", value: "withdrawn" },

  { label: "Archived", value: "archived" },

];

export const WORK_TYPES: { label: string; value: WorkType }[] = [

  { label: "Remote", value: "remote" },

  { label: "Hybrid", value: "hybrid" },

  { label: "Onsite", value: "onsite" },

];