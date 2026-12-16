import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { terms } from "@/content/legal";

export const metadata: Metadata = { title: "Términos y condiciones" };

export default function Page() {
  return <LegalPage title="Términos y condiciones" sections={terms} />;
}
