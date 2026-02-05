import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "lucide-react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-blue-50/30">
      <div className="container mx-auto px-4 py-8">
        {/* Header Override for Page-Specific Nav (Optional, mostly visual matching) */}
        <div className="mb-12 flex items-center justify-end">
          <Link href="/" className="flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-zinc-900">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>

        <div className="flex flex-col items-center">
          <h1 className="mb-12 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Community Events
          </h1>

          <Card className="w-full max-w-2xl bg-white shadow-sm">
            <CardHeader>
              <CardTitle>Find Events Near You</CardTitle>
              <CardDescription>
                Connect with your community through local events
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" placeholder="Enter city" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="state">State</Label>
                  <Input id="state" placeholder="Enter state" />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-24 flex flex-col items-center justify-center text-center">
            <div className="mb-6 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-100">
              <Calendar className="h-12 w-12 text-zinc-400" />
            </div>
            <h3 className="text-xl font-semibold text-zinc-900">
              No upcoming events
            </h3>
            <p className="mt-2 text-zinc-500">
              Check back soon for new events in your area
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
