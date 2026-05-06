"use client";

import { Check, ChevronsUpDown, Plus } from "lucide-react";

import type { Company } from "@/lib/types";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type CompanyComboboxProps = {
  companies: Company[];
  value: string;
  onValueChange: (value: string) => void;
  disabled?: boolean;
  onAddCompany?: () => void;
};

export function CompanyCombobox({
  companies,
  value,
  onValueChange,
  disabled = false,
  onAddCompany,
}: CompanyComboboxProps) {
  const selectedCompany = companies.find((company) => company.id === value);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          role="combobox"
          disabled={disabled}
          className="w-full justify-between"
        >
          {selectedCompany ? selectedCompany.name : "Select company"}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
        <Command>
          <CommandInput placeholder="Search companies..." />

          <CommandList>
            <CommandEmpty>
              <div className="flex flex-col items-center gap-2 py-4">
                <p className="text-sm text-muted-foreground">
                  No company found.
                </p>

                {onAddCompany && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={onAddCompany}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add company
                  </Button>
                )}
              </div>
            </CommandEmpty>

            <CommandGroup>
              {companies.map((company) => (
                <CommandItem
                  key={company.id}
                  value={company.name}
                  onSelect={() => {
                    onValueChange(company.id);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === company.id ? "opacity-100" : "opacity-0"
                    )}
                  />

                  <div className="flex flex-col">
                    <span>{company.name}</span>

                    {company.primary_location && (
                      <span className="text-xs text-muted-foreground">
                        {company.primary_location}
                      </span>
                    )}
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}