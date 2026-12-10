"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
      <nav className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="font-semibold text-lg tracking-tight text-slate-100 hover:text-white transition"
        >
          Hendra Siswanto<span className="text-indigo-400">.</span>
        </Link>

        <div className="flex gap-8 text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  pb-1 transition-all duration-200
                  ${
                    isActive
                      ? "text-white border-b-2 border-indigo-400"
                      : "text-slate-400 border-b-2 border-transparent hover:text-slate-200 hover:border-slate-700"
                  }
                `}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
