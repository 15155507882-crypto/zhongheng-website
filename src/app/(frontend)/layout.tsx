import "@/app/globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CTASection } from "@/components/home/CTASection";
import { StructuredData, organizationSchema, webSiteSchema } from "@/components/shared/StructuredData";

export const dynamic = "force-dynamic";

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <StructuredData data={{ ...organizationSchema(), ...webSiteSchema() }} />
      <Header />
      <main className="flex-1">{children}</main>
      <CTASection />
      <Footer />
    </>
  );
}
