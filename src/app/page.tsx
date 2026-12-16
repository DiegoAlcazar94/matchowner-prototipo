import { DashboardShowcase } from "@/components/dashboard-showcase";
import { Hero } from "@/components/hero";
import {
  Comparison,
  Faq,
  FinalCta,
  Problems,
  Solution,
} from "@/components/sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problems />
      <Solution />
      <DashboardShowcase />
      <Comparison />
      <Faq />
      <FinalCta />
    </>
  );
}
