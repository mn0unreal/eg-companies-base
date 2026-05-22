import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CompanyProfile } from "@/components/company-profile";
import { getCompanyById } from "@/lib/data";

interface CompanyPageProps {
  params: Promise<{ id: string }>;
}

export default async function CompanyPage({ params }: CompanyPageProps) {
  const { id } = await params;
  const company = getCompanyById(id);

  if (!company) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <CompanyProfile company={company} />
      </main>
      <Footer />
    </div>
  );
}

export async function generateStaticParams() {
  const { companies } = await import("@/lib/data");
  return companies.map((company) => ({
    id: company.id,
  }));
}
