import { Plus } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export function TopNav() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-background px-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Job Leads</h1>
        <p className="text-sm text-muted-foreground">
          Track applications, recruiters, referrals, and follow-ups.
        </p>
      </div>

      <Button asChild>
        <Link href="/applications/new">
          <Plus className="mr-2 h-4 w-4" />
          New Application
        </Link>
      </Button>
    </header>
  );
}