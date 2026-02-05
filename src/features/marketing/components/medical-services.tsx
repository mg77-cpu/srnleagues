import { Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import * as motion from "framer-motion/client";

export function MedicalServices() {
  return (
    <section className="w-full bg-blue-50/50 py-24">
      <div className="container mx-auto px-4">
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto flex max-w-4xl flex-col items-center rounded-3xl bg-white p-12 text-center shadow-lg ring-1 ring-zinc-100"
        >
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-500 text-white shadow-md">
            <Stethoscope className="h-10 w-10" />
          </div>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-zinc-900">
            Medical Services
          </h2>
          <p className="mb-8 max-w-lg text-lg text-zinc-600">
            We partner with trusted medical providers to bring healthcare services directly to your home.
          </p>
          <Button size="lg" className="bg-blue-600 text-white hover:bg-blue-700">
            Explore Medical Services
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
