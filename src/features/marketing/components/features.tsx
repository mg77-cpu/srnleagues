import { ShieldCheck, LayoutDashboard, Calendar } from "lucide-react";
import * as motion from "framer-motion/client";
import type { Variants } from "framer-motion";

const features = [
  {
    title: "Verified Caregivers",
    description: "Every provider is manually vetted and background-checked for your peace of mind.",
    icon: ShieldCheck,
  },
  {
    title: "Family Dashboard",
    description: "Manage appointments, care notes, and payments in one central portal.",
    icon: LayoutDashboard,
  },
  {
    title: "Instant Booking",
    description: "Schedule home visits or community activities in seconds with real-time availability.",
    icon: Calendar,
  },
];

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Features() {
  return (
    <section className="relative w-full bg-zinc-50 py-24">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Everything you need to care for your loved ones
          </h2>
          <p className="mt-4 text-lg text-zinc-600">
            Platform features designed to make senior care simple, safe, and transparent.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-8 md:grid-cols-3"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={item}
              className="glass group relative flex flex-col items-start rounded-2xl border border-zinc-200 bg-white/50 p-8 shadow-sm transition-all hover:border-zinc-300 hover:shadow-md"
            >
              <div className="mb-4 rounded-xl bg-zinc-100 p-3 text-zinc-900 transition-colors group-hover:bg-zinc-900 group-hover:text-white">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-zinc-900">
                {feature.title}
              </h3>
              <p className="text-zinc-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
