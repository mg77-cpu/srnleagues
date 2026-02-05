import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-100 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <Heart className="h-6 w-6 fill-blue-600 text-blue-600" />
          <span className="text-xl font-bold text-zinc-900">Snr Leagues</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600">
          <Link href="/services" className="hover:text-zinc-900">Services</Link>
          <Link href="/events" className="hover:text-zinc-900">Events</Link>
          <Link href="/portal" className="hover:text-zinc-900">Family Portal</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
            Dashboard
          </Button>
        </div>
      </div>
    </header>
  );
}
