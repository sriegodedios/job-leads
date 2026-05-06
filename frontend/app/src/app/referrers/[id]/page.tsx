import { ReferrerDetail } from "@/components/referrers/referrer-detail";

type ReferrerDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ReferrerDetailPage({
  params,
}: ReferrerDetailPageProps) {
  const { id } = await params;

  return <ReferrerDetail id={id} />;
}