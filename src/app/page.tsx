import { Hero } from "@/features/marketing/components/hero";
import { Features } from "@/features/marketing/components/features";
import { Services } from "@/features/marketing/components/services";
import { MedicalServices } from "@/features/marketing/components/medical-services";
import { CtaBanner } from "@/features/marketing/components/cta-banner";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-white">
      <Hero />
      <Services />
      <MedicalServices />
      <Features />
      <CtaBanner />
    </main>
  );
}
