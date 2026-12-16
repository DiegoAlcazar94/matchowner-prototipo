import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { privacy } from "@/content/legal";

export const metadata: Metadata = { title: "Política de privacidad" };

export default function Page() {
  return <LegalPage title="Política de privacidad" sections={privacy} showContact />;
}
