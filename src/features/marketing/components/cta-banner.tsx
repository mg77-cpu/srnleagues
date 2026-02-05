import { Button } from "@/components/ui/button";

export function CtaBanner() {
  return (
    <section className="w-full bg-blue-600 py-24 text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
          Ready to Get Started?
        </h2>
        <p className="mb-10 text-lg text-blue-100">
          Search for the services you need or browse our categories
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button 
            size="lg" 
            className="w-full bg-white text-blue-600 hover:bg-blue-50 sm:w-auto"
          >
            Browse All Services
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="w-full border-blue-400 bg-transparent text-white hover:bg-blue-700 hover:text-white sm:w-auto"
          >
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
