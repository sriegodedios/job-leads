import { ApplicationDetail } from "@/components/application/application-detail";

type ApplicationDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ApplicationDetailPage({
  params,
}: ApplicationDetailPageProps) {
  const { id } = await params;

  return <ApplicationDetail id={id} />;
}