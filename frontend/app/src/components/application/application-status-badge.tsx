import type { ApplicationStatus } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

type ApplicationStatusBadgeProps = {
  status: ApplicationStatus;
};

const STATUS_LABELS: Record<ApplicationStatus, string> = {
  saved: "Saved",
  submitted: "Submitted",
  in_progress: "In Progress",
  paused: "Paused",
  offer: "Offer",
  closed: "Closed",
  withdrawn: "Withdrawn",
  archived: "Archived",
};

export function ApplicationStatusBadge({
  status,
}: ApplicationStatusBadgeProps) {
  const label = STATUS_LABELS[status] ?? status;

  if (status === "offer") {
    return <Badge className="bg-emerald-600 hover:bg-emerald-600">{label}</Badge>;
  }

  if (status === "closed" || status === "withdrawn") {
    return <Badge variant="destructive">{label}</Badge>;
  }

  if (status === "paused") {
    return <Badge variant="secondary">{label}</Badge>;
  }

  if (status === "in_progress") {
    return <Badge>{label}</Badge>;
  }

  return <Badge variant="outline">{label}</Badge>;
}