import { ApplicationTable } from "@/components/application/application-table";

export default function ApplicationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Applications</h2>
        <p className="mt-2 text-muted-foreground">
          Track every job req you applied to, along with status, company, and next steps.
        </p>
      </div>

      <div className="w-full max-w-[1400px]">
        <ApplicationTable />
      </div>
    </div>
  );
}