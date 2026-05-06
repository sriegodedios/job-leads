import { NewApplicationForm } from "@/components/application/new-application-form";

export default function NewApplicationPage() {

  return (

    <div className="space-y-6">

      <div>

        <h2 className="text-3xl font-bold tracking-tight">New Application</h2>

        <p className="mt-2 text-muted-foreground">

          Add a new role, connect it to a company, and start tracking the lead.

        </p>

      </div>

      <NewApplicationForm />

    </div>

  );

}