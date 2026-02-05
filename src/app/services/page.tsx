import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";

// Mock data based on the image
const services = [
  {
    id: 1,
    title: "Test Housekeeping",
    type: "housekeeping",
    price: 60.00,
    description: "Test housekeeping service",
  },
  {
    id: 2,
    title: "Test Housekeeping",
    type: "housekeeping",
    price: 60.00,
    description: "Test housekeeping service",
  },
  {
    id: 3,
    title: "Test Housekeeping",
    type: "housekeeping",
    price: 60.00,
    description: "Test housekeeping service",
  },
  {
    id: 4,
    title: "Test Housekeeping",
    type: "housekeeping",
    price: 60.00,
    description: "Test housekeeping service",
  },
  {
    id: 5,
    title: "Test Housekeeping",
    type: "housekeeping",
    price: 60.00,
    description: "Test housekeeping service",
  },
  {
    id: 6,
    title: "Deep Cleaning",
    type: "cleaning",
    price: 120.00,
    description: "Thorough deep cleaning service for your entire home.",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-blue-50/30">
      <div className="container mx-auto px-4 py-8">
        {/* Header Override */}
        <div className="mb-8 flex items-center justify-end">
          <Link href="/" className="flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-zinc-900">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>

        {/* Page Title Section */}
        <div className="mb-16 text-center">
          <h1 className="mb-6 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Our Services
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-zinc-600">
            Professional care services delivered by Snr Leagues—trusted, insured, and guaranteed to meet your needs.
          </p>
        </div>

        {/* Trust Badges */}
        <div className="mx-auto mb-20 grid max-w-4xl gap-6 sm:grid-cols-3">
          <div className="flex flex-col items-center justify-center rounded-xl border border-zinc-200 bg-white p-8 text-center shadow-sm">
            <ShieldCheck className="mb-4 h-10 w-10 text-blue-600" />
            <h3 className="font-semibold text-zinc-900">Fully Insured</h3>
          </div>
          <div className="flex flex-col items-center justify-center rounded-xl border border-zinc-200 bg-white p-8 text-center shadow-sm">
            <CheckCircle2 className="mb-4 h-10 w-10 text-blue-600" />
            <h3 className="font-semibold text-zinc-900">Quality Guaranteed</h3>
          </div>
          <div className="flex flex-col items-center justify-center rounded-xl border border-zinc-200 bg-white p-8 text-center shadow-sm">
            <Sparkles className="mb-4 h-10 w-10 text-blue-600" />
            <h3 className="font-semibold text-zinc-900">Professional Staff</h3>
          </div>
        </div>

        {/* Filter Section */}
        <div className="mb-12 flex flex-col items-center justify-center">
          <label className="mb-3 text-sm font-medium text-zinc-900">Filter by Service Type</label>
          <Select>
            <SelectTrigger className="w-[180px] bg-white">
              <SelectValue placeholder="All Services" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Services</SelectItem>
              <SelectItem value="housekeeping">Housekeeping</SelectItem>
              <SelectItem value="cleaning">Cleaning</SelectItem>
              <SelectItem value="care">Senior Care</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Services Grid */}
        <div className="mb-8">
          <h2 className="mb-6 text-xl font-bold text-zinc-900">91 Services Available</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Card key={service.id} className="overflow-hidden border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-md">
                <CardHeader className="pb-3">
                  <h3 className="text-xl font-semibold text-zinc-900">{service.title}</h3>
                  <div className="mt-2">
                    <Badge variant="default" className="bg-blue-600 hover:bg-blue-700">
                      {service.type}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pb-4">
                  <div className="mb-2 text-2xl font-bold text-blue-600">
                    ${service.price.toFixed(2)}
                  </div>
                  <p className="text-sm text-zinc-600">
                    {service.description}
                  </p>
                </CardContent>
                <CardFooter className="flex flex-col gap-4 border-t border-zinc-50 bg-zinc-50/50 p-6">
                  <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                    Book This Service
                  </Button>
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <ShieldCheck className="h-4 w-4 text-blue-600" />
                    Insured & Guaranteed
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
