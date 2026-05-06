import { CompanyCardGrid } from "@/components/companies/company-card-grid";

export default function CompaniesPage() {
  return (
    <div className="w-full space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Companies</h2>
        <p className="mt-2 text-muted-foreground">
          Track target companies, application volume, and the most recent moving
          opportunity.
        </p>
      </div>

      <CompanyCardGrid />
    </div>
  );
}