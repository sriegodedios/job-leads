import { ReferrerCardGrid } from "@/components/referrers/referrer-card-grid";

export default function ReferralsPage() {
  return (
    <div className="w-full space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Referrers</h2>
        <p className="mt-2 text-muted-foreground">
          Track people who may be able to refer you, along with their company,
          role, LinkedIn, and contact notes.
        </p>
      </div>

      <ReferrerCardGrid />
    </div>
  );
}