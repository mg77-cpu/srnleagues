import Link from "next/link";
import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-zinc-950 py-16 text-zinc-400">
      <div className="container mx-auto grid gap-12 px-4 md:grid-cols-4">
        <div className="col-span-1 md:col-span-1">
          <Link href="/" className="mb-6 flex items-center gap-2 text-white">
            <Heart className="h-6 w-6 fill-white text-white" />
            <span className="text-xl font-bold">Snr Leagues</span>
          </Link>
          <p className="text-sm">
            Trusted care services for seniors and their families.
          </p>
        </div>
        
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="#" className="hover:text-white">Home Services</Link></li>
            <li><Link href="#" className="hover:text-white">Senior Care</Link></li>
            <li><Link href="#" className="hover:text-white">Pet Services</Link></li>
            <li><Link href="#" className="hover:text-white">Medical Services</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Company</h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="#" className="hover:text-white">Why Us</Link></li>
            <li><Link href="#" className="hover:text-white">For Families</Link></li>
            <li><Link href="#" className="hover:text-white">For Seniors</Link></li>
            <li><Link href="#" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Support</h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="#" className="hover:text-white">Family Portal</Link></li>
            <li><Link href="#" className="hover:text-white">Dashboard</Link></li>
            <li><Link href="#" className="hover:text-white">Request Service</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto mt-16 border-t border-zinc-800 px-4 pt-8 text-center text-xs">
        <p>&copy; {new Date().getFullYear()} Snr Leagues. All rights reserved.</p>
      </div>
    </footer>
  );
}
