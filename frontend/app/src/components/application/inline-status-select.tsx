"use client";

import type { ApplicationStatus } from "@/lib/types";
import { APPLICATION_STATUSES } from "@/lib/constants";

import { ApplicationStatusBadge } from "@/components/application/application-status-badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type InlineStatusSelectProps = {
  value: ApplicationStatus;
  disabled?: boolean;
  onSave: (value: ApplicationStatus) => Promise<void> | void;
};

export function InlineStatusSelect({
  value,
  disabled = false,
  onSave,
}: InlineStatusSelectProps) {
  return (
    <div className="space-y-2">
      <p className="text-sm text-muted-foreground">Status</p>

      <Select
        value={value}
        disabled={disabled}
        onValueChange={(nextValue) => {
          void onSave(nextValue as ApplicationStatus);
        }}
      >
        <SelectTrigger className="w-full">
          <SelectValue>
            <ApplicationStatusBadge status={value} />
          </SelectValue>
        </SelectTrigger>

        <SelectContent>
          {APPLICATION_STATUSES.map((status) => (
            <SelectItem key={status.value} value={status.value}>
              {status.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}