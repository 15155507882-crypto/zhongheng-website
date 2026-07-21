import { getSiteSettings } from "@/lib/data";
import { ClientHeader } from "./ClientHeader";

export async function Header() {
  const settings = await getSiteSettings();
  const logoObj = settings?.logo;
  const logoUrl = (logoObj && typeof logoObj === "object" ? (logoObj as any).url || "" : "") + "?v=" + Date.now();

  return <ClientHeader logoUrl={logoUrl} />;
}
