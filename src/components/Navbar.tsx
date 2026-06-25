import { Button } from "./ui/button";
import { Droplets } from "lucide-react";

export function Navbar() {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 pt-8 px-12">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
          <Droplets className="w-6 h-6 text-foreground" />
          <span>Unique</span>
        </div>
        
        {/* Links */}
        <nav className="hidden md:flex items-center gap-10 font-bold text-[15px] text-foreground/80">
          <a href="#" className="hover:text-primary transition-colors">About Us</a>
          <a href="#" className="hover:text-primary transition-colors">Services</a>
          <a href="#" className="hover:text-primary transition-colors">Features</a>
          <a href="#" className="hover:text-primary transition-colors">Help</a>
        </nav>
        
        {/* CTA */}
        <Button className="rounded-full px-8 py-5 bg-foreground text-background hover:bg-foreground/90 font-bold shadow-xl">
          Book Now
        </Button>
      </div>
    </header>
  );
}
