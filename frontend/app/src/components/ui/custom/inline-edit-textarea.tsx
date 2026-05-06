"use client";

import { useEffect, useState } from "react";
import { Check, Pencil, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

type InlineEditTextareaProps = {
  label?: string;
  value?: string | null;
  placeholder?: string;
  disabled?: boolean;
  rows?: number;
  className?: string;
  onSave: (value: string) => Promise<void> | void;
};

export function InlineEditTextarea({
  label,
  value,
  placeholder = "Add notes",
  disabled = false,
  rows = 6,
  className,
  onSave,
}: InlineEditTextareaProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftValue, setDraftValue] = useState(value ?? "");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setDraftValue(value ?? "");
  }, [value]);

  async function handleSave() {
    const normalizedValue = draftValue.trim();

    if (normalizedValue === (value ?? "")) {
      setIsEditing(false);
      return;
    }

    try {
      setIsSaving(true);
      await onSave(normalizedValue);
      setIsEditing(false);
    } finally {
      setIsSaving(false);
    }
  }

  function handleCancel() {
    setDraftValue(value ?? "");
    setIsEditing(false);
  }

  return (
    <div className={["group space-y-2", className].filter(Boolean).join(" ")}>
      {(label || !isEditing) && (
        <div className="flex items-center justify-between">
          {label && <p className="text-sm text-muted-foreground">{label}</p>}

          {!isEditing && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={disabled}
              onClick={() => setIsEditing(true)}
              className="opacity-0 group-hover:opacity-100"
            >
              <Pencil className="mr-2 h-3.5 w-3.5" />
              Edit
            </Button>
          )}
        </div>
      )}

      {isEditing ? (
        <div className="space-y-3">
          <Textarea
            value={draftValue}
            placeholder={placeholder}
            disabled={disabled || isSaving}
            onChange={(event) => setDraftValue(event.target.value)}
            rows={rows}
            autoFocus
          />

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={disabled || isSaving}
              onClick={handleCancel}
            >
              <X className="mr-2 h-4 w-4" />
              Cancel
            </Button>

            <Button
              type="button"
              disabled={disabled || isSaving}
              onClick={handleSave}
            >
              <Check className="mr-2 h-4 w-4" />
              Save
            </Button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={disabled}
          onClick={() => setIsEditing(true)}
          className="w-full rounded-md text-left disabled:cursor-not-allowed disabled:opacity-60"
        >
          {value ? (
            <p className="whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
              {value}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">{placeholder}</p>
          )}
        </button>
      )}
    </div>
  );
}