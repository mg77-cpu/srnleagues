import { 
  Home, 
  Users, 
  PawPrint, 
  Calendar, 
  Sparkles, 
  Car, 
  Utensils, 
  HeartHandshake, 
  Stethoscope, 
  Activity 
} from "lucide-react";
import * as motion from "framer-motion/client";
import type { Variants } from "framer-motion";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "Home Services",
    description: "General home maintenance, repairs, and organization.",
    tags: ["Maintenance", "Repairs", "Organization"],
    icon: Home,
    color: "bg-blue-500",
  },
  {
    title: "Housekeeping",
    description: "Professional cleaning, laundry, and deep cleaning services.",
    tags: ["Cleaning", "Laundry", "Deep Clean"],
    icon: Sparkles,
    color: "bg-teal-500",
  },
  {
    title: "Care for Seniors",
    description: "Daily living assistance and personal care support.",
    tags: ["Caregiving", "Personal Care", "Hygiene"],
    icon: Users,
    color: "bg-purple-500",
  },
  {
    title: "Medical Support",
    description: "Nursing care, medication management, and health monitoring.",
    tags: ["Nursing", "Meds", "Vitals"],
    icon: Stethoscope,
    color: "bg-rose-500",
  },
  {
    title: "Companionship",
    description: "Social visits, reading, games, and friendly conversation.",
    tags: ["Social", "Games", "Reading"],
    icon: HeartHandshake,
    color: "bg-pink-500",
  },
  {
    title: "Meal Delivery",
    description: "Fresh, nutritious meals delivered or prepared at home.",
    tags: ["Nutrition", "Cooking", "Delivery"],
    icon: Utensils,
    color: "bg-orange-500",
  },
  {
    title: "Transportation",
    description: "Safe rides to medical appointments, errands, and events.",
    tags: ["Rides", "Appointments", "Errands"],
    icon: Car,
    color: "bg-indigo-500",
  },
  {
    title: "Massage & Wellness",
    description: "Therapeutic massage and relaxation therapies.",
    tags: ["Massage", "Relaxation", "Therapy"],
    icon: Activity,
    color: "bg-cyan-500",
  },
  {
    title: "Pet Services",
    description: "Pet care, walking, grooming, and veterinary support.",
    tags: ["Pet Care", "Walking", "Grooming"],
    icon: PawPrint,
    color: "bg-green-500",
  },
  {
    title: "Events & Activities",
    description: "Social events, workshops, and community activities.",
    tags: ["Workshops", "Social", "Outings"],
    icon: Calendar,
    color: "bg-yellow-500",
  },
];

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Services() {
  return (
    <section className="w-full bg-white py-24">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Explore Our Services
          </h2>
          <p className="mt-4 text-lg text-zinc-600">
            Choose a category to get started
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={item}
              className="group relative flex flex-col items-center rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-sm transition-all hover:border-zinc-300 hover:shadow-md"
            >
              <div
                className={cn(
                  "mb-6 flex h-16 w-16 items-center justify-center rounded-full transition-transform group-hover:scale-110",
                  service.color,
                  "text-white"
                )}
              >
                <service.icon className="h-8 w-8" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-zinc-900">
                {service.title}
              </h3>
              <p className="mb-6 text-sm text-zinc-600">
                {service.description}
              </p>
              <div className="mt-auto flex flex-wrap justify-center gap-2 text-xs text-zinc-500 italic">
                 {service.tags.join(" • ")}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
