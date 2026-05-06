"use client";

import { useEffect, useState } from "react";
import { Check, Pencil, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type InlineEditTextProps = {
  label?: string;
  value?: string | null;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  textClassName?: string;
  compact?: boolean;
  onSave: (value: string) => Promise<void> | void;
};

export function InlineEditText({
  label,
  value,
  placeholder = "Add value",
  disabled = false,
  className,
  textClassName,
  compact = false,
  onSave,
}: InlineEditTextProps) {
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
    <div
      className={[
        "group space-y-1",
        compact ? "inline-block" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {label && <p className="text-sm text-muted-foreground">{label}</p>}

      {isEditing ? (
        <div
          className={[
            "flex items-center gap-2",
            compact ? "min-w-[220px]" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <Input
            value={draftValue}
            placeholder={placeholder}
            disabled={disabled || isSaving}
            onChange={(event) => setDraftValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                void handleSave();
              }

              if (event.key === "Escape") {
                event.preventDefault();
                handleCancel();
              }
            }}
            autoFocus
          />

          <Button
            type="button"
            size="icon"
            variant="outline"
            disabled={disabled || isSaving}
            onClick={handleSave}
          >
            <Check className="h-4 w-4" />
          </Button>

          <Button
            type="button"
            size="icon"
            variant="ghost"
            disabled={disabled || isSaving}
            onClick={handleCancel}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <button
          type="button"
          disabled={disabled}
          onClick={() => setIsEditing(true)}
          className={[
            "flex items-center justify-between rounded-md text-left transition-colors hover:bg-muted/50 disabled:cursor-not-allowed disabled:opacity-60",
            compact ? "min-h-0 w-auto gap-1 px-0" : "min-h-9 w-full",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <span
            className={[
              "break-words text-lg font-semibold",
              !value ? "text-muted-foreground" : "",
              textClassName,
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {value || placeholder}
          </span>

          <Pencil
            className={[
              "shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100",
              compact ? "h-3 w-3" : "h-3.5 w-3.5",
            ]
              .filter(Boolean)
              .join(" ")}
          />
        </button>
      )}
    </div>
  );
}