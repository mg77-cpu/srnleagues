"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative flex min-h-[90vh] w-full flex-col items-center justify-center overflow-hidden bg-white px-4 py-24 text-zinc-900 md:py-32">
      {/* Background Gradients - Subtle for light mode */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.02),transparent_50%)]" />
      
      <div className="container relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-16 md:flex-row md:justify-between">
        
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex max-w-2xl flex-col items-center text-center md:items-start md:text-left"
        >
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl md:text-6xl lg:text-7xl">
            Find the Care Your <span className="text-zinc-500">Family Deserves</span>
          </h1>
          <p className="mt-6 text-lg text-zinc-600 md:text-xl">
            A trusted marketplace connecting families with vetted senior care providers, community events, and management tools.
          </p>
          
          <div className="mt-10 flex w-full flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
            <Button size="lg" className="w-full bg-zinc-900 text-white hover:bg-zinc-800 sm:w-auto">
              Browse Services
            </Button>
            <Button variant="outline" size="lg" className="w-full border-zinc-200 bg-transparent text-zinc-900 hover:bg-zinc-100 sm:w-auto">
              How it Works
            </Button>
          </div>
        </motion.div>

        {/* Glass Card - Floating Service Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative w-full max-w-sm"
        >
          {/* Light mode glass effect: white with shadow and subtle border */}
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white/80 p-1 shadow-2xl backdrop-blur-md">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-zinc-100">
              <Image 
                src="/mockimages/1.png" 
                alt="Care Service" 
                fill 
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute bottom-3 left-3 rounded-lg bg-white/90 px-3 py-1 text-xs font-medium text-zinc-900 backdrop-blur-sm shadow-sm">
                Vetted Provider
              </div>
            </div>
            
            <div className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-zinc-900">In-Home Care</h3>
                  <p className="text-sm text-zinc-500">Professional assistance</p>
                </div>
                <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-900">
                  $25/hr
                </span>
              </div>
              
              <div className="mt-4 flex items-center gap-3 border-t border-zinc-100 pt-4">
                <div className="h-8 w-8 rounded-full bg-zinc-200" />
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-zinc-900">Sarah Jenkins</span>
                  <span className="text-[10px] text-zinc-500">Certified Caregiver</span>
                </div>
                <Button size="sm" className="ml-auto bg-zinc-900 text-white hover:bg-zinc-800">
                  Book
                </Button>
              </div>
            </div>
          </div>
          
          {/* Decorative Elements - Adjusted for light mode */}
          <div className="absolute -right-12 -top-12 -z-10 h-64 w-64 rounded-full bg-indigo-100/50 blur-3xl" />
          <div className="absolute -bottom-12 -left-12 -z-10 h-64 w-64 rounded-full bg-blue-100/50 blur-3xl" />
        </motion.div>
        
      </div>
    </section>
  );
}
