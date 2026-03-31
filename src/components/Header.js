import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-terra-cream/95 backdrop-blur-md border-b border-terra-sand shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-terra-green rounded-full flex items-center justify-center text-white font-bold text-xl">
              T
            </div>
            <span className="font-heading font-semibold text-xl text-terra-soil">
              TerraLife
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="#vision" className="text-terra-soil/80 hover:text-terra-green transition">Vision</Link>
            <Link href="#actions" className="text-terra-soil/80 hover:text-terra-green transition">Actions</Link>
            <Link href="#impact" className="text-terra-soil/80 hover:text-terra-green transition">Impact</Link>
            <Link href="#get-involved" className="text-terra-soil/80 hover:text-terra-green transition">Get Involved</Link>
          </nav>

          <button className="md:hidden text-terra-soil" onClick={() => setOpen(!open)}>
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {open && (
          <div className="md:hidden py-6 border-t border-terra-sand">
            <nav className="flex flex-col items-center gap-6 text-terra-soil text-lg">
              <Link href="#vision" onClick={() => setOpen(false)}>Vision</Link>
              <Link href="#actions" onClick={() => setOpen(false)}>Actions</Link>
              <Link href="#impact" onClick={() => setOpen(false)}>Impact</Link>
              <Link href="#get-involved" onClick={() => setOpen(false)}>Get Involved</Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}