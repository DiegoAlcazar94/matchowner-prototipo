import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { deletion } from "@/content/legal";

export const metadata: Metadata = { title: "Eliminar la cuenta" };

export default function Page() {
  return <LegalPage title="Eliminar la cuenta" sections={deletion} showContact />;
}
