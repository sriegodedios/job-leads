import { CompanyDetail } from "@/components/companies/company-detail";

type CompanyDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function CompanyDetailPage({
  params,
}: CompanyDetailPageProps) {
  const { id } = await params;

  return <CompanyDetail id={id} />;
}